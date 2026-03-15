from sqlalchemy.orm import Session
from app.database.db import SessionLocal
from app.database import models


def recommend_courses(degree_level: str, field: str) -> list:
    db: Session = SessionLocal()

    try:
        query = db.query(models.Course)

        # Flexible filtering
        if degree_level and degree_level.lower() != "unknown":
            query = query.filter(
                models.Course.degree_level.ilike(f"%{degree_level}%")
            )

        if field and field.lower() != "unknown":
            query = query.filter(
                models.Course.field.ilike(f"%{field}%")
            )

        courses = query.all()

        # 🔥 If no results, fallback to all courses
        if not courses:
            courses = db.query(models.Course).limit(6).all()

        result = [
            {
                "id": course.id,
                "title": course.name,
                "degree_level": course.degree_level,
                "field": course.field,
                "duration": course.duration,
                "fees": course.fees,
                "career_path": course.career_path,
                "admission_process": course.admission_process,
            }
            for course in courses
        ]

        return result

    finally:
        db.close()

