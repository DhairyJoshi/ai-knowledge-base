import os
import pickle
import faiss
from sentence_transformers import SentenceTransformer
from django.conf import settings

class AISearchService:
    _instance = None
    _model = None
    _index = None
    _metadata = []

    @classmethod
    def get_instance(cls):
        if cls._instance is None:
            cls._instance = cls()
        return cls._instance

    def __init__(self):
        print("Loading AI Model...")
        self._model = SentenceTransformer(settings.EMBEDDING_MODEL)
        self.load_resources()

    def load_resources(self):
        """Loads or reloads the FAISS index and metadata"""
        if os.path.exists(settings.VECTOR_INDEX_PATH):
            self._index = faiss.read_index(settings.VECTOR_INDEX_PATH)
        else:
            print(f"Warning: Index file not found at {settings.VECTOR_INDEX_PATH}")
            self._index = None

        if os.path.exists(settings.METADATA_PATH):
            with open(settings.METADATA_PATH, "rb") as f:
                self._metadata = pickle.load(f)
        else:
            print(f"Warning: Metadata file not found at {settings.METADATA_PATH}")
            self._metadata = []

    def search(self, query, top_k=3):
        if not self._index or not self._metadata:
            self.load_resources()
            if not self._index:
                return [{"source": "Error", "score": 0.0, "error": "Index or metadata not loaded. Run ingestion first."}]

        query_embedding = self._model.encode([query])
        distances, indices = self._index.search(query_embedding, top_k)

        results = []
        for idx, dist in zip(indices[0], distances[0]):
            if idx < len(self._metadata):
                filename = self._metadata[idx]["source"]
                content = ""
                try:
                    file_path = os.path.join(settings.DOCS_PATH, filename)
                    if os.path.exists(file_path):
                        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                            content = f.read()
                    else:
                        content = "Content file not found."
                except Exception as e:
                    print(f"Error reading document {filename}: {e}")
                    content = "Error reading content."

                results.append({
                    "source": filename,
                    "score": float(dist),
                    "confidence": (1 / (1 + float(dist))) * 100,
                    "content": content
                })
            else:
                results.append({
                    "source": "Unknown",
                    "score": float(dist),
                    "confidence": 0.0,
                    "content": "Unknown source"
                })
        return results

    def add_document(self, filename, content):
        """Adds a document to the disk, updates index and metadata"""
        # 1. Save file to disk
        file_path = os.path.join(settings.DOCS_PATH, filename)
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(content)
        
        # 2. Generate Embedding
        embedding = self._model.encode([content])
        
        # 3. Update Index
        if self._index is None:
             self._index = faiss.IndexFlatL2(embedding.shape[1])
        
        self._index.add(embedding)
        
        # 4. Update Metadata
        self._metadata.append({"source": filename})
        
        # 5. Save Artifacts to Disk
        faiss.write_index(self._index, settings.VECTOR_INDEX_PATH)
        with open(settings.METADATA_PATH, "wb") as f:
            pickle.dump(self._metadata, f)
            
        return {"status": "success", "file": filename}
