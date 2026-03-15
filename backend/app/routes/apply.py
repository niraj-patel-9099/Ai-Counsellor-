from fastapi import APIRouter
from app.agents.form_agent import generate_application_form

router = APIRouter()

@router.get("/apply-form")
def get_form(course_name: str):
    return {
        "course": course_name,
        "fields": generate_application_form(course_name)
    }
