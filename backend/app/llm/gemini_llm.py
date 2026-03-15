from typing import Any
from langchain_core.runnables import Runnable
from google import genai
from google.genai.errors import ClientError
from app.core.config import settings


class GeminiLLM(Runnable):
    def __init__(self, model: str = "gemini-2.5-flash"):
        self.client = genai.Client(api_key=settings.GEMINI_API_KEY)
        self.model = model

    def invoke(self, input: Any, config=None) -> str:
        try:
            response = self.client.models.generate_content(
                model=self.model,
                contents=str(input)
            )
            return response.text

        except ClientError as e:
            print("Gemini API Error:", e)

            # 🔥 Graceful fallback
            return """
            {
                "degree_level": "unknown",
                "field": "unknown",
                "action": "general_query",
                "confidence": 0.0
            }
            """


