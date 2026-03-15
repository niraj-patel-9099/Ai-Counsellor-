import stripe
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.db import get_db
from app.database import models
from app.core.config import settings

router = APIRouter(prefix="/payment", tags=["Payment"])

stripe.api_key = settings.STRIPE_SECRET_KEY


# ==========================================
# 💳 CREATE STRIPE CHECKOUT SESSION
# ==========================================
@router.post("/create-session/{booking_id}")
def create_payment_session(
    booking_id: int,
    db: Session = Depends(get_db)
):
    booking = db.query(models.Booking).filter(
        models.Booking.id == booking_id
    ).first()

    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    if booking.is_paid:
        raise HTTPException(status_code=400, detail="Already paid")

    try:
        session = stripe.checkout.Session.create(
            payment_method_types=["card"],
            mode="payment",
            line_items=[
                {
                    "price_data": {
                        "currency": "inr",
                        "product_data": {
                            "name": f"Booking Fee - {booking.course_name}"
                        },
                        "unit_amount": booking.amount * 100,
                    },
                    "quantity": 1,
                }
            ],
            success_url="http://localhost:5173/payment-success?session_id={CHECKOUT_SESSION_ID}",
            cancel_url="http://localhost:5173/payment-cancel",
        )

        booking.stripe_session_id = session.id
        db.commit()

        return {"checkout_url": session.url}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ==========================================
# ✅ CONFIRM PAYMENT (SAFE VERSION)
# ==========================================
@router.get("/confirm")
def confirm_payment(
    session_id: str,
    db: Session = Depends(get_db)
):
    try:
        session = stripe.checkout.Session.retrieve(
            session_id,
            expand=["payment_intent.payment_method"]
        )

        if session.payment_status != "paid":
            raise HTTPException(
                status_code=400,
                detail="Payment not completed"
            )

        booking = db.query(models.Booking).filter(
            models.Booking.stripe_session_id == session_id
        ).first()

        if not booking:
            raise HTTPException(
                status_code=404,
                detail="Booking not found"
            )

        # ✅ Avoid marking paid multiple times
        if not booking.is_paid:
            booking.is_paid = True
            db.commit()

        # ===============================
        # 🔥 Extract Stripe Data Safely
        # ===============================

        payment_intent = session.payment_intent
        payment_method = None
        card = None

        if payment_intent and hasattr(payment_intent, "payment_method"):
            payment_method = payment_intent.payment_method

        if payment_method and hasattr(payment_method, "card"):
            card = payment_method.card

        return {
            "booking_id": booking.id,
            "course_name": booking.course_name,
            "amount": booking.amount,
            "status": "Paid",

            # 🔐 Safe payment details
            "customer_email": (
                session.customer_details.email
                if session.customer_details
                else None
            ),
            "card_holder_name": (
                payment_method.billing_details.name
                if payment_method and payment_method.billing_details
                else None
            ),
            "card_brand": (
                card.brand if card else None
            ),
            "card_last4": (
                card.last4 if card else None
            ),
            "transaction_id": (
                payment_intent.id if payment_intent else None
            ),
            "payment_date": session.created
        }

    except stripe.error.StripeError as e:
        raise HTTPException(
            status_code=400,
            detail=f"Stripe error: {str(e)}"
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Server error: {str(e)}"
        )
