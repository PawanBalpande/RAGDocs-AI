from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from backend.app.rag.llm import get_llm
from backend.app.rag.vector_store import load_vector_store


router = APIRouter()


class ChatRequest(BaseModel):
    question: str


@router.post("/")
def ask_question(request: ChatRequest):
    try:
        vector_store = load_vector_store()
    except RuntimeError as exc:
        raise HTTPException(
            status_code=400,
            detail="No vector database found. Upload and index a PDF first.",
        ) from exc

    relevant_docs = vector_store.similarity_search(request.question, k=3)
    context = "\n\n".join(doc.page_content for doc in relevant_docs)

    prompt = f"""
Answer the user's question using only the context below.
If the answer is not in the context, say you do not know.

Context:
{context}

Question:
{request.question}
"""

    llm = get_llm()
    response = llm.invoke(prompt)

    return {
        "question": request.question,
        "answer": response.content,
        "sources_used": len(relevant_docs),
    }
