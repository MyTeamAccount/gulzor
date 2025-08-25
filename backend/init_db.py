import os
import subprocess
import sys

def run_migrations():
    """Run database migrations"""
    try:
        # Run alembic upgrade
        subprocess.run([sys.executable, "-m", "alembic", "upgrade", "head"], check=True)
        print("✅ Database migrations completed successfully!")
    except subprocess.CalledProcessError as e:
        print(f"❌ Error running migrations: {e}")
        return False
    return True

def seed_database():
    """Seed the database with initial data"""
    try:
        subprocess.run([sys.executable, "seed.py"], check=True)
        print("✅ Database seeded successfully!")
    except subprocess.CalledProcessError as e:
        print(f"❌ Error seeding database: {e}")
        return False
    return True

if __name__ == "__main__":
    print("🚀 Initializing database...")
    
    if run_migrations():
        seed_database()
    else:
        print("❌ Failed to initialize database")
        sys.exit(1)
