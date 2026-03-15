from langchain_core.language_models.llms import LLM
from typing import Optional, List


class MockLLM(LLM):
    """
    Mock LLM for development (no billing, no API).
    This simulates how an LLM responds to prompts.
    """

    @property
    def _llm_type(self) -> str:
        return "mock-llm"

    def _call(
        self,
        prompt: str,
        stop: Optional[List[str]] = None,
    ) -> str:
        prompt_lower = prompt.lower()

        # Intent agent response
        if "intent extraction" in prompt_lower or "intent" in prompt_lower:
            return """
            {
              "degree_level": "masters",
              "field": "ai",
              "action": "explore_courses",
              "confidence": 0.9
            }
            """

        # Eligibility agent response
        if "eligibility" in prompt_lower:
            return """
            {
              "eligible": true,
              "reason": "Student has a CS background and wants to pursue AI at masters level."
            }
            """

        # Recommendation agent response
        if "recommend" in prompt_lower:
            return """
            {
              "recommended_courses": ["MSc AI", "MSc Data Science", "MSc Machine Learning"]
            }
            """

        return "{}"
