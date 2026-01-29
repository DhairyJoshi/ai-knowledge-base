from fastapi import FastAPI
from app.search import search

app = FastAPI(title="AI Knowledge Base Search")

@app.get("/search")
def search_docs(q: str):
    results = search(q)
    return {
        "query": q,
        "results": results
    }
