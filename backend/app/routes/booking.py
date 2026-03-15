from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Dict
import stripe

from app.database.db import get_db
from app.database import models
from app.core.config import settings
from app.agents.form_agent import generate_application_form

router = APIRouter(prefix="/booking", tags=["Booking"])

stripe.api_key = settings.STRIPE_SECRET_KEY


# ===============================
# 📦 REQUEST SCHEMA
# ===============================

class BookingRequest(BaseModel):
    student: Dict
    course_name: str


# ===============================
# 💳 CREATE BOOKING + STRIPE
# ===============================

@router.post("/create")
def create_booking(
    payload: BookingRequest,
    db: Session = Depends(get_db)
):
    try:
        student_data = payload.student
        course_name = payload.course_name

        # Create student
        student = models.Student(**student_data)
        db.add(student)
        db.commit()
        db.refresh(student)

        # Create booking, but do NOT set is_paid to True yet
        booking = models.Booking(
            student_id=student.id,
            course_name=course_name,
            amount=5000
        )
        db.add(booking)
        db.commit()
        db.refresh(booking)

        # Removed bypass: The actual payment will be handled by /payment/create-session

        return {"success": True, "booking_id": booking.id, "message": "Booking created. Ready for Stripe checkout."}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ===============================
# 📝 APPLY WITHOUT PAYMENT (Optional)
# ===============================

@router.post("/apply")
def apply_for_course(
    payload: dict,
    db: Session = Depends(get_db)
):
    booking = models.Booking(
        course_name=payload.get("course_name"),
        form_data=payload.get("form_data")
    )

    db.add(booking)
    db.commit()
    db.refresh(booking)

    return booking


# ===============================
# 📄 GET FORM FIELDS
# ===============================

@router.get("/form-fields")
def get_application_form(
    course_name: str,
    degree_level: str = "unknown"
):
    fields = generate_application_form(course_name, degree_level)
    return {"fields": fields}
