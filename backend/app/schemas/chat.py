from pydantic import BaseModel


class ChatRequest(BaseModel):
    massage: str