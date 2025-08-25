from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.v1.api import api_router


def create_application() -> FastAPI:
    app = FastAPI(title="Gulzor Plant Marketplace", version="1.0.0")

    # CORS
    allow_origins = [o.strip() for o in settings.BACKEND_CORS_ORIGINS.split(",") if o.strip()]
    if not allow_origins:
        allow_origins = ["*"]
    app.add_middleware(
        CORSMiddleware,
        allow_origins=allow_origins,
        allow_credentials=True,
        allow_methods=["*"]
        ,
        allow_headers=["*"]
        ,
    )

    # API
    app.include_router(api_router, prefix="/api/v1")

    @app.get("/health")
    def healthcheck():
        return {"status": "ok"}

    return app


app = create_application()


