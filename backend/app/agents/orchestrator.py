from app.agents.intent_agent import extract_intent
from app.agents.eligibility_agent import check_eligibility
from app.agents.recommendation_agent import recommend_courses
from app.agents.chat_agent import generate_counsellor_reply


def run_student_counsellor_agent(
    student_message: str,
    student_background: str = "Not provided"
) -> dict:

    # 1️⃣ Extract intent
    intent = extract_intent(student_message)

    degree_level = intent.get("degree_level", "unknown")
    field = intent.get("field", "unknown")

    # 2️⃣ Check eligibility
    eligibility = check_eligibility(
        degree_level=degree_level,
        field=field,
        student_background=student_background
    )

    # 3️⃣ Get recommendations (MUST return LIST)
    recommendations = recommend_courses(
        degree_level=degree_level,
        field=field
    )

    # 🔥 Ensure recommendations is always a list
    if not isinstance(recommendations, list):
        recommendations = []

    # 4️⃣ Create conversational reply via LLM
    reply_message = generate_counsellor_reply(
        student_message=student_message,
        field=field,
        degree_level=degree_level,
        eligibility=eligibility,
        courses=recommendations
    )

    return {
        "reply": reply_message,
        "courses": recommendations,
        "eligibility": eligibility
    }
