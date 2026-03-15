from app.database.db import SessionLocal
from app.database.models import Course


def seed_courses():
    db = SessionLocal()

    # Clear existing courses to ensure we have the latest seed data
    db.query(Course).delete()
    db.commit()

    sample_courses = [
        Course(
            name="BSc Computer Science",
            degree_level="Bachelor",
            field="Computer Science",
            eligibility="High school with Mathematics",
            duration="3 years",
            fees=20000,
            career_path="Software Developer, Data Analyst",
            admission_process="Online application + transcripts"
        ),
        Course(
            name="MSc Data Science",
            degree_level="Master",
            field="Data Science",
            eligibility="Bachelor in CS or related field",
            duration="2 years",
            fees=25000,
            career_path="Data Scientist, ML Engineer",
            admission_process="Submit transcripts + SOP"
        ),
        Course(
            name="BBA Business Administration",
            degree_level="Bachelor",
            field="Business",
            eligibility="High school completion",
            duration="3 years",
            fees=18000,
            career_path="Business Manager, Entrepreneur",
            admission_process="Online application"
        ),
        Course(
            name="BSc Artificial Intelligence",
            degree_level="Bachelor",
            field="AI & Robotics",
            eligibility="High school with Math and Physics",
            duration="4 years",
            fees=22000,
            career_path="AI Engineer, Robotics Specialist",
            admission_process="Entrance exam + Interview"
        ),
        Course(
            name="MA Digital Marketing",
            degree_level="Master",
            field="Marketing",
            eligibility="Bachelor in any field",
            duration="1.5 years",
            fees=15000,
            career_path="Marketing Manager, SEO Specialist",
            admission_process="Portfolio submission + Interview"
        ),
        Course(
            name="BSc Cybersecurity",
            degree_level="Bachelor",
            field="Information Security",
            eligibility="High school diploma",
            duration="3 years",
            fees=21000,
            career_path="Security Analyst, Ethical Hacker",
            admission_process="Online application"
        ),
        Course(
            name="MBA Finance",
            degree_level="Master",
            field="Finance",
            eligibility="Bachelor with 2 years work experience",
            duration="2 years",
            fees=30000,
            career_path="Investment Banker, Financial Analyst",
            admission_process="GMAT score + Interview"
        ),
        Course(
            name="BSc Cloud Computing",
            degree_level="Bachelor",
            field="Computer Science",
            eligibility="High school with Math",
            duration="3 years",
            fees=19000,
            career_path="Cloud Architect, DevOps Engineer",
            admission_process="Online application"
        ),
        Course(
            name="B.Des UI/UX Design",
            degree_level="Bachelor",
            field="Design",
            eligibility="High school completion",
            duration="4 years",
            fees=23000,
            career_path="Product Designer, UX Researcher",
            admission_process="Design Portfolio + Interview"
        )
    ]

    db.add_all(sample_courses)
    db.commit()
    db.close()

    print("✅ Sample courses seeded successfully!")

