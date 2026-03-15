import json
from langchain_core.prompts import PromptTemplate
from langchain_core.runnables import RunnableSequence
from app.llm import get_llm

llm = get_llm()


eligibility_prompt = PromptTemplate(
    input_variables = [
        "degree_level",
        "field",
        "student_background"
    ],
    template = """
You are an AI Eligibility Evaluation Agent for a university counselling platform.

Your task is to decide whether a student is eligible for a given program.

Student details:
- Desired degree level: {degree_level}
- Field of study: {field}
- Academic background: {student_background}

Evaluate eligibility carefully and logically.

Return ONLY valid JSON in this format:
{{
  "eligible": true or false,
  "reason": "short explanation"
}}
"""
)

eligibility_chain = RunnableSequence(
    eligibility_prompt,
    llm
)



def check_eligibility(degree_level: str, field: str, student_background: str):
    try:
        response = eligibility_chain.invoke({
            "degree_level": degree_level,
            "field": field,
            "student_background": student_background
        })
        
        clean_response = response.strip()
        if clean_response.startswith("```json"):
            clean_response = clean_response[7:-3].strip()
        elif clean_response.startswith("```"):
            clean_response = clean_response[3:-3].strip()
            
        return json.loads(clean_response)
    except Exception as e:
        print(f"Error checking eligibility: {e}")
        # Rule-based fallback
        if degree_level.lower() == "unknown":
            return {
                "eligible": True,
                "reason": "General exploration allowed."
            }

        if degree_level.lower() == "masters" and "bachelor" in student_background.lower():
            return {
                "eligible": True,
                "reason": "Student eligible for Masters."
            }

        return {
            "eligible": True,
            "reason": "Eligibility assumed valid."
        }
