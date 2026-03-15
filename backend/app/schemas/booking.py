from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # ===============================
    # DATABASE
    # ===============================
    DATABASE_URL: str = "mysql+pymysql://root:password@localhost/student_counsellor"

    # ===============================
    # STRIPE
    # ===============================
    STRIPE_SECRET_KEY: str
    STRIPE_PUBLISHABLE_KEY: str
    STRIPE_SUCCESS_URL: str = "http://localhost:3000/payment-success"
    STRIPE_CANCEL_URL: str = "http://localhost:3000/payment-cancel"

    class Config:
        env_file = ".env"


# ✅ THIS MUST EXIST
settings = Settings()
