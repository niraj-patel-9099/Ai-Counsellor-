import json
from langchain_core.prompts import PromptTemplate
from langchain_core.runnables import RunnableSequence
from app.llm import get_llm
import re


llm = get_llm()

intent_prompt = PromptTemplate(
    input_variables=["student_message"],
    template="""
You are an AI Intent Extraction Agent for a student counselling platform.

Analyze the student's message and extract intent in STRICT JSON format.

Student message:
"{student_message}"

Return ONLY valid JSON in this schema:
{{
  "degree_level": "bachelors | masters | phd | unknown",
  "field": "string",
  "action": "explore_courses | check_eligibility | general_query",
  "confidence": number between 0 and 1
}}
"""
)

intent_chain = RunnableSequence(intent_prompt, llm)


def extract_intent(student_message: str) -> dict:
    try:
        response = intent_chain.invoke({"student_message": student_message})
        
        # Clean the response if it contains markdown markers
        clean_response = response.strip()
        if clean_response.startswith("```json"):
            clean_response = clean_response[7:-3].strip()
        elif clean_response.startswith("```"):
            clean_response = clean_response[3:-3].strip()
            
        return json.loads(clean_response)
    except Exception as e:
        print(f"Error extracting intent: {e}")
        # Rule-based fallback
        msg = student_message.lower()
        degree = "unknown"
        if "master" in msg:
            degree = "masters"
        elif "bachelor" in msg:
            degree = "bachelors"

        field = "unknown"
        if "data" in msg:
            field = "data science"
        elif "finance" in msg:
            field = "finance"

        return {
            "degree_level": degree,
            "field": field,
            "action": "explore_courses",
            "confidence": 0.5
        }
