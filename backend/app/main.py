from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.routes import chat_routes, upload_routes

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_routes.router, prefix="/api/upload", tags=["Upload"])
app.include_router(chat_routes.router, prefix="/api/chat", tags=["Chat"])


@app.get("/")
def home():
    return {"message": "Welcome to RAGDocs AI backend"}
