from pathlib import Path

from langchain_community.vectorstores import FAISS

from backend.app.rag.embeddings import get_embeddings

VECTOR_DB_DIR = Path("data/vector_db")
VECTOR_DB_DIR.mkdir(parents=True, exist_ok=True)

_vector_store = None


def create_vector_store(chunks):
    global _vector_store
    embeddings = get_embeddings()

    if _vector_store is not None:
        _vector_store.add_documents(chunks)
    elif (VECTOR_DB_DIR / "index.faiss").exists():
        _vector_store = FAISS.load_local(
            str(VECTOR_DB_DIR), embeddings, allow_dangerous_deserialization=True
        )
        _vector_store.add_documents(chunks)
    else:
        _vector_store = FAISS.from_documents(chunks, embeddings)

    _vector_store.save_local(str(VECTOR_DB_DIR))
    return _vector_store


def load_vector_store():
    global _vector_store

    if _vector_store is not None:
        return _vector_store

    if not (VECTOR_DB_DIR / "index.faiss").exists():
        raise RuntimeError("No vector database found. Upload a PDF first.")

    _vector_store = FAISS.load_local(
        str(VECTOR_DB_DIR),
        get_embeddings(),
        allow_dangerous_deserialization=True,
    )
    return _vector_store
