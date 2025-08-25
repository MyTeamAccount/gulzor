from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./gulzor.db"
    BACKEND_CORS_ORIGINS: str = "http://localhost:5173,http://localhost:3000"
    APP_ENV: str = "development"

    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()


