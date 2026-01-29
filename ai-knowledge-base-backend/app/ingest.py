import os
import pickle
import faiss
from sentence_transformers import SentenceTransformer
from app.config import *

# Ensure vector store directory exists
os.makedirs(os.path.dirname(VECTOR_INDEX_PATH), exist_ok=True)

def ingest_documents():
    print("Loading model...")
    model = SentenceTransformer(EMBEDDING_MODEL)

    documents = []
    metadata = []

    if not os.path.exists(DOCS_PATH):
        print(f"Documents directory {DOCS_PATH} not found.")
        return

    print(f"Reading documents from {DOCS_PATH}...")
    for file in os.listdir(DOCS_PATH):
        if file.endswith(".txt"):
            path = os.path.join(DOCS_PATH, file)
            with open(path, "r", encoding="utf-8") as f:
                text = f.read()
                documents.append(text)
                metadata.append({"source": file})

    if not documents:
        print("No documents found.")
        return

    print(f"Encoding {len(documents)} documents...")
    embeddings = model.encode(documents)

    print("Building FAISS index...")
    index = faiss.IndexFlatL2(embeddings.shape[1])
    index.add(embeddings)

    print(f"Saving index to {VECTOR_INDEX_PATH}...")
    faiss.write_index(index, VECTOR_INDEX_PATH)

    print(f"Saving metadata to {METADATA_PATH}...")
    with open(METADATA_PATH, "wb") as f:
        pickle.dump(metadata, f)

    print("✅ Documents ingested successfully")

if __name__ == "__main__":
    ingest_documents()
