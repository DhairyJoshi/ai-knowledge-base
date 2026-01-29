# AI Knowledge Base System

A semantic search application that allows users to upload, index, and intelligently search through IT support documents using AI. The system understands the *meaning* of queries (e.g., "broken internet" matches "wifi_troubleshooting.txt") rather than just matching keywords.

## Architecture Overview

The system consists of three main parts:
1.  **Frontend**: A React application for searching and uploading documents.
2.  **Backend**: A Django API that handles file management and AI processing.
3.  **AI Engine**: A combination of SentenceTransformers (to understand text) and FAISS (to search vectors).

### How It Works

#### 1. Document Ingestion (Uploading)
When you upload a file (via frontend or backend script):
1.  **Text Extraction**: The system reads the content of the file (`.txt` or `.md`).
2.  **Vectorization**: The AI model (`all-MiniLM-L6-v2`) converts the text into a **Vector Embedding** (a list of 384 numbers representing the semantic meaning).
3.  **Indexing**: This vector is added to the **FAISS Index** (a specialized database for similarity search).
4.  **Storage**: The file content is saved to disk, and the index is saved to `vector_store/index.faiss`.

#### 2. Semantic Search
When you search for something:
1.  **Query Processing**: Your search query (e.g., "VPN error 691") is converted into a vector using the same AI model.
2.  **Similarity Search**: FAISS compares this query vector against all document vectors in the index to find the nearest neighbors.
3.  **Ranking**: Results are ranked by **Confidence Score** (based on mathematical distance).
4.  **Retrieval**: The backend fetches the actual text content from the file system and returns it to the frontend.

---

## Tech Stack

### Frontend (`ai-knowledge-base-frontend`)
*   **Framework**: React 19 + Vite
*   **Styling**: Tailwind CSS
*   **State Management**: Redux Toolkit (RTK Query) for API caching and state.
*   **Routing**: React Router DOM (v7)
*   **Icons**: Lucide React

### Backend (`ai-knowledge-base-backend`)
*   **Framework**: Django 6.0 + Django REST Framework
*   **AI/ML**: 
    *   `sentence-transformers`: For generating text embeddings.
    *   `faiss-cpu`: For high-performance vector similarity search.
    *   `numpy`: For numerical operations.
*   **Storage**: Local file system (for documents and index).

---

## Setup & Run

### Prerequisites
*   Node.js (v18+)
*   Python (v3.10+)

### 1. Backend Setup
Navigate to the backend directory:
```bash
cd ai-knowledge-base-backend
```

Create and activate virtual environment (if not already done):
```bash
python -m venv venv
# Windows
venv\Scripts\activate
# Mac/Linux
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

Run the server:
```bash
python manage.py runserver
```
The API runs at `http://127.0.0.1:8000`.

### 2. Frontend Setup
Navigate to the frontend directory:
```bash
cd ai-knowledge-base-frontend
```

Install dependencies:
```bash
npm install
```

Run the development server:
```bash
npm run dev
```
The app runs at `http://localhost:5173`.

---

## Features

### Semantic Search
*   Query understanding beyond keywords.
*   Real-time search results.
*   **Confidence Score**: Shows how sure the AI is about the match (0-100%).
*   **View Details**: Click any result to view the full document in a modal.

### Document Management
*   **Upload**: Drag & drop or select `.txt`/`.md` files via the "Add Document" page.
*   **Auto-Indexing**: Uploaded files are immediately processed and available for search.
*   **Formats**: Supports text and markdown files.

### Management Commands (Backend)
If you manually verify or add files to the `ai-knowledge-base-data` folder physically, you can force a re-index:

```bash
python manage.py ingest_docs
```

---

## Project Structure

```
x:/ai-knowledge-base/
├── ai-knowledge-base-backend/    # Django Project
│   ├── backend/                  # Settings & URL configuration
│   ├── search_api/               # Main App
│   │   ├── services.py           # Core AI Logic (Singleton)
│   │   ├── views.py              # API Endpoints
│   │   └── management/           # ingest_docs command
│   ├── manage.py
│   └── requirements.txt
│
├── ai-knowledge-base-frontend/   # React Project
│   ├── src/
│   │   ├── components/           # UI Components (ResultsDisplay, etc.)
│   │   ├── features/api/         # Redux API Slice
│   │   ├── pages/                # Route Pages (SearchPage, UploadPage)
│   │   └── App.jsx               # Main Router
│   └── package.json
│
└── ai-knowledge-base-data/       # Document Storage
    ├── vpn_troubleshooting.txt
    ├── wifi_not_connecting.txt
    └── ...
```