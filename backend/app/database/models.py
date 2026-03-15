from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    Text,
    Boolean,
    ForeignKey,
    JSON
)
from sqlalchemy.orm import relationship
from .db import Base


# ===============================
# 🎓 COURSE TABLE
# ===============================
class Course(Base):
    __tablename__ = "courses"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(255), nullable=False)
    degree_level = Column(String(100), nullable=False)
    field = Column(String(100), nullable=False)
    
    form_data = Column(JSON, nullable=True)

    eligibility = Column(Text, nullable=False)
    duration = Column(String(50), nullable=False)
    fees = Column(Float, nullable=False)

    career_path = Column(Text, nullable=False)
    admission_process = Column(Text, nullable=False)


# ===============================
# 👤 STUDENT TABLE
# ===============================
class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)

    full_name = Column(String(100), nullable=False)
    email = Column(String(100), index=True, nullable=False)
    phone = Column(String(20), nullable=False)
    education = Column(String(100), nullable=False)
    interests = Column(String(200))

    # One student → many bookings
    bookings = relationship(
        "Booking",
        back_populates="student",
        cascade="all, delete"
    )


# ===============================
# 💳 BOOKING TABLE
# ===============================
class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)

    student_id = Column(Integer, ForeignKey("students.id"))
    course_name = Column(String(150), nullable=False)

    amount = Column(Integer, default=5000)
    is_paid = Column(Boolean, default=False)

    stripe_session_id = Column(String(255), nullable=True)
    form_data = Column(JSON, nullable=True)

    # Many bookings → one student
    student = relationship("Student", back_populates="bookings")


