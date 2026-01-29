import pickle
import faiss
from sentence_transformers import SentenceTransformer
import os
from app.config import *

print("Loading model for search...")
model = SentenceTransformer(EMBEDDING_MODEL)

index = None
metadata = []

def load_resources():
    global index, metadata
    if os.path.exists(VECTOR_INDEX_PATH):
        index = faiss.read_index(VECTOR_INDEX_PATH)
    else:
        print(f"Warning: Index file not found at {VECTOR_INDEX_PATH}")

    if os.path.exists(METADATA_PATH):
        with open(METADATA_PATH, "rb") as f:
            metadata = pickle.load(f)
    else:
        print(f"Warning: Metadata file not found at {METADATA_PATH}")

load_resources()

def search(query, top_k=3):
    if index is None or not metadata:
        load_resources()
        if index is None:
            return [{"source": "Error", "score": 0.0, "error": "Index not loaded"}]

    query_embedding = model.encode([query])
    distances, indices = index.search(query_embedding, top_k)

    results = []
    for idx, dist in zip(indices[0], distances[0]):
        if idx < len(metadata):
            results.append({
                "source": metadata[idx]["source"],
                "score": float(dist)
            })
        else:
             results.append({
                "source": "Unknown",
                "score": float(dist)
            })

    return results
