from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
from app.agents.orchestrator import run_student_counsellor_agent
from typing import Optional
from pydantic import BaseModel


router = APIRouter()


# -------- Course Schema --------
class Course(BaseModel):
    id: int
    title: str
    degree_level: str
    field: str
    duration: Optional[str] = None
    fees: Optional[float] = None   # ✅ FIXED
    career_path: Optional[str] = None
    admission_process: Optional[str] = None


# -------- Request Schema --------
class ChatRequest(BaseModel):
    message: str
    student_background: Optional[str] = None


# -------- Response Schema --------
class ChatResponse(BaseModel):
    reply: str
    courses: List[Course]
    eligibility: dict  # optional (can remove later)


# -------- Route --------
@router.post("/chat", response_model=ChatResponse)
def chat_with_counsellor(request: ChatRequest):

    result = run_student_counsellor_agent(
        student_message=request.message,
        student_background=request.student_background or "Not provided"
    )

    return result
