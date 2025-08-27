from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://postgres:1234@localhost:5432/gulzor"
    BACKEND_CORS_ORIGINS: str = "http://localhost:5173,http://localhost:3000,http://10.12.0.130:5173,http://10.12.0.130:3000,http://10.12.0.130:8000"
    APP_ENV: str = "development"

    class Config:
        env_file = ".env"
        case_sensitive = True
        extra = "allow"


settings = Settings()


