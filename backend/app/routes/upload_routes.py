from pathlib import Path

from fastapi import APIRouter, File, HTTPException, UploadFile

from backend.app.rag.document_loader import load_pdf
from backend.app.rag.text_splitter import split_documents
from backend.app.rag.vector_store import create_vector_store

router = APIRouter()

UPLOAD_DIR = Path("data/uploaded_docs")
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


@router.post("/")
async def upload_pdf(file: UploadFile = File(...)):
    file_path = UPLOAD_DIR / file.filename

    with open(file_path, "wb") as f:
        content = await file.read()
        f.write(content)

    documents = load_pdf(str(file_path))
    chunks = split_documents(documents)

    try:
        create_vector_store(chunks)
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail="Could not create the local vector database for this PDF.",
        ) from exc

    return {
        "filename": file.filename,
        "file_path": str(file_path),
        "pages_loaded": len(documents),
        "chunks_created": len(chunks),
        "message": "PDF uploaded, loaded, split, and indexed successfully"
    }
