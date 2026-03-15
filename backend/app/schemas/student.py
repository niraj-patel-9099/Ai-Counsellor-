from pydantic import BaseModel, EmailStr
from typing import Optional


# ===============================
# 👤 STUDENT CREATE SCHEMA
# ===============================
class StudentCreate(BaseModel):
    full_name: str
    email: EmailStr
    phone: str
    education: str
    interests: Optional[str] = None


# ===============================
# 💳 BOOKING CREATE SCHEMA
# ===============================
class BookingCreate(BaseModel):
    course_name: str


# ===============================
# 📤 RESPONSE SCHEMA
# ===============================
class BookingResponse(BaseModel):
    booking_id: int
    student_id: int
    course_name: str
    amount: int
    is_paid: bool

    class Config:
        from_attributes = True
