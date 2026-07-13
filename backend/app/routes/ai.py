from fastapi import APIRouter
from app.models.course import PromptRequest
from app.services.ai_service import ask_groq, generate_module_content

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)

@router.post("/generate")
def generate_course(request: PromptRequest):

    result = ask_groq(request.prompt)

    return {
        "response": result
    }


@router.post("/module")
def module_content(request: PromptRequest):

    result = generate_module_content(request.prompt)

    return {
        "response": result
    }