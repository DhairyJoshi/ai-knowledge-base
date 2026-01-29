import os
import pickle
import faiss
from django.core.management.base import BaseCommand
from django.conf import settings
from sentence_transformers import SentenceTransformer

class Command(BaseCommand):
    help = 'Ingests IT documents and builds the vector index'

    def handle(self, *args, **options):
        self.stdout.write(self.style.SUCCESS('Starting document ingestion...'))
        
        # Ensure directory exists
        os.makedirs(os.path.dirname(settings.VECTOR_INDEX_PATH), exist_ok=True)

        model = SentenceTransformer(settings.EMBEDDING_MODEL)

        documents = []
        metadata = []
        docs_path = settings.DOCS_PATH

        if not os.path.exists(docs_path):
             self.stdout.write(self.style.ERROR(f"Documents directory {docs_path} not found."))
             return

        for file in os.listdir(docs_path):
            if file.endswith(".txt") or file.endswith(".md"):
                path = os.path.join(docs_path, file)
                try:
                    with open(path, "r", encoding="utf-8") as f:
                        text = f.read()
                        documents.append(text)
                        metadata.append({"source": file})
                except Exception as e:
                    self.stdout.write(self.style.ERROR(f"Error reading {file}: {e}"))

        if not documents:
            self.stdout.write(self.style.WARNING("No documents found."))
            return

        self.stdout.write(f"Encoding {len(documents)} documents...")
        embeddings = model.encode(documents)

        self.stdout.write("Building FAISS index...")
        index = faiss.IndexFlatL2(embeddings.shape[1])
        index.add(embeddings)

        self.stdout.write(f"Saving index to {settings.VECTOR_INDEX_PATH}...")
        faiss.write_index(index, settings.VECTOR_INDEX_PATH)

        self.stdout.write(f"Saving metadata to {settings.METADATA_PATH}...")
        with open(settings.METADATA_PATH, "wb") as f:
            pickle.dump(metadata, f)

        self.stdout.write(self.style.SUCCESS("✅ Documents ingested successfully"))
