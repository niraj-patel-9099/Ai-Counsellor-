from fastapi import FastAPI

from app.database.db import engine
from app.database import models
from app.routes import courses, chat
from fastapi.middleware.cors import CORSMiddleware
from app.routes import booking 
from app.routes import payment
from app.database.seed_courses import seed_courses







app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



# Create databse tables
models.Base.metadata.create_all(bind=engine)

app.include_router(courses.router)
app.include_router(chat.router)
app.include_router(booking.router)
app.include_router(payment.router)
seed_courses()


@app.get("/")
def root():
    return {"message": "API is running"}
