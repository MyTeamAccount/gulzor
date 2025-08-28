from pydantic_settings import BaseSettings
from typing import List
import os


class Settings(BaseSettings):
    # Database - Use environment variables or defaults
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL", 
        "postgresql://postgres:your_password@localhost:5432/gulzor"
    )
    
    # CORS - Fixed as list instead of string
    BACKEND_CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://10.12.0.130:5173",
        "http://10.12.0.130:3000",
    ]
    
    # JWT Settings
    SECRET_KEY: str = "your-secret-key-here-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_DAYS: int = 365  # 1 year
    
    class Config:
        env_file = None  # Don't use .env file


settings = Settings()


