from sqlalchemy.orm import Session
from app.database import models
from app.schemas.student import StudentCreate


# ===============================
# 🔍 GET STUDENT BY EMAIL
# ===============================
def get_student_by_email(db: Session, email: str):
    return (
        db.query(models.Student)
        .filter(models.Student.email == email)
        .first()
    )


# ===============================
# ➕ CREATE STUDENT
# ===============================
def create_student(db: Session, student: StudentCreate):
    # Check if student already exists
    existing_student = get_student_by_email(db, student.email)

    if existing_student:
        return existing_student

    # Create new student
    new_student = models.Student(
        full_name=student.full_name,
        email=student.email,
        phone=student.phone,
        education=student.education,
        interests=student.interests
    )

    db.add(new_student)
    db.commit()
    db.refresh(new_student)

    return new_student
