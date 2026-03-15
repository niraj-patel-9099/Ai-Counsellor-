from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # 🔹 Database
    DB_HOST: str
    DB_PORT: int
    DB_USER: str
    DB_PASSWORD: str
    DB_NAME: str

    # 🔹 Optional (won’t crash if missing)
    STRIPE_SECRET_KEY: str | None = None
    STRIPE_PUBLISHABLE_KEY: str | None = None
    GEMINI_API_KEY: str | None = None
    FRONTEND_URL: str | None = None

    class Config:
        env_file = ".env"
        extra = "ignore"   # 🔥 VERY IMPORTANT


settings = Settings()

