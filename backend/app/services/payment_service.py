import stripe
from sqlalchemy.orm import Session

from app.database import models
from app.core.config import STRIPE_SECRET_KEY, FRONTEND_URL

stripe.api_key = STRIPE_SECRET_KEY


def create_stripe_checkout_session(db: Session, booking_id: int):
    booking = db.query(models.Booking).filter(
        models.Booking.id == booking_id
    ).first()

    if not booking:
        raise ValueError("Booking not found")

    session = stripe.checkout.Session.create(
        payment_method_types=["card"],
        mode="payment",
        line_items=[
            {
                "price_data": {
                    "currency": "inr",
                    "product_data": {
                        "name": f"Course Booking: {booking.course_name}"
                    },
                    "unit_amount": booking.amount * 100  # ₹ → paise
                },
                "quantity": 1
            }
        ],
        success_url=f"{FRONTEND_URL}/payment-success?booking_id={booking.id}",
        cancel_url=f"{FRONTEND_URL}/payment-cancel",
    )

    booking.stripe_session_id = session.id
    db.commit()

    return session.url
