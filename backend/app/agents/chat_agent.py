from langchain_core.prompts import PromptTemplate
from langchain_core.runnables import RunnableSequence
from app.llm import get_llm

llm = get_llm()

counsellor_prompt = PromptTemplate(
    input_variables=["student_message", "field", "degree_level", "eligibility_reason", "course_list"],
    template="""
You are a friendly and professional AI Career Counsellor. 

The student said: "{student_message}"

Based on our analysis:
- Field: {field}
- Degree Level: {degree_level}
- Eligibility Status: {eligibility_reason}
- Recommended Courses: {course_list}

Write a natural, helpful, and encouraging response to the student. 
If no courses are found, suggest they share more about their interests.
If they are eligible, congratulate them and point out the specific courses.

Keep the response concise (2-4 sentences).

Response:
"""
)

chat_chain = RunnableSequence(counsellor_prompt, llm)

def generate_counsellor_reply(student_message: str, field: str, degree_level: str, eligibility: dict, courses: list) -> str:
    course_list_str = ", ".join([c['title'] for c in courses]) if courses else "No specific courses found yet."
    
    try:
        reply = chat_chain.invoke({
            "student_message": student_message,
            "field": field,
            "degree_level": degree_level,
            "eligibility_reason": eligibility.get("reason", "Criteria met"),
            "course_list": course_list_str
        })
        return reply.strip()
    except Exception as e:
        print(f"Error generating chat reply: {e}")
        return f"Based on your interest in {field} at {degree_level} level, I've found some courses that might fit you!"
