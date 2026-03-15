import json
from app.llm import get_llm

llm = get_llm()


def generate_application_form(
    course_name: str,
    degree_level: str,
    student_background: str = ""
):
    """
    Hybrid form generator:
    - Uses Gemini if available
    - Falls back to rule-based logic
    """

    # 🔹 1. Try Gemini first
    try:
        prompt = f"""
You are an AI admissions officer.

Create a dynamic application form for this student.

Course details:
- Course name: {course_name}
- Degree level: {degree_level}
- Student background: {student_background}

Rules:
- Ask only relevant questions
- Use professional admission-style questions
- Keep it concise (4–6 fields max)

Return ONLY valid JSON:

[
  {{
    "name": "field_key",
    "label": "Human readable label",
    "type": "text"
  }}
]
"""

        response = llm.invoke(prompt)

        fields = json.loads(response)

        if isinstance(fields, list) and len(fields) > 0:
            return fields

    except Exception:
        pass

    # 🔹 2. Fallback: rule-based (your existing logic)

    if "AI" in course_name or "Data" in course_name:
        return [
            {"name": "programming_experience", "label": "Programming Experience", "type": "text"},
            {"name": "math_background", "label": "Math Background", "type": "text"},
            {"name": "research_interest", "label": "Research Interest", "type": "text"}
        ]

    if "MBA" in course_name:
        return [
            {"name": "work_experience", "label": "Work Experience", "type": "text"},
            {"name": "leadership_experience", "label": "Leadership Experience", "type": "text"},
            {"name": "career_goal", "label": "Career Goal", "type": "text"}
        ]

    return [
        {"name": "motivation", "label": "Why do you want this course?", "type": "text"},
        {"name": "future_plan", "label": "Your future plan", "type": "text"}
    ]
