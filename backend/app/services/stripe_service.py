import stripe

from sqlalchemy.orm import Session
from app.database import models
from app.core.config import get_settings

settings = get_settings()

# 🔐 Stripe API key
stripe.api_key = settings.STRIPE_SECRET_KEY


def create_stripe_checkout_session(
    db: Session,
    booking: models.Booking
):
    session = stripe.checkout.Session.create(
        payment_method_types=["card"],
        mode="payment",

        line_items=[
            {
                "price_data": {
                    "currency": "inr",
                    "product_data": {
                        "name": f"Course Booking: {booking.course_name}",
                    },
                    "unit_amount": booking.amount * 100,  # ₹ → paise
                },
                "quantity": 1,
            }
        ],

        success_url=f"{settings.FRONTEND_URL}/success?booking_id={booking.id}",
        cancel_url=f"{settings.FRONTEND_URL}/cancel",

        metadata={
            "booking_id": booking.id
        }
    )

    booking.stripe_session_id = session.id
    db.commit()

    return session.url

