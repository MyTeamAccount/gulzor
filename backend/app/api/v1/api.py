from fastapi import APIRouter

from app.api.v1.endpoints import home, plants, orders, shops, stats, files, auth

api_router = APIRouter()

api_router.include_router(home.router, tags=["home"])
api_router.include_router(home.router, prefix="/home", tags=["home"])
api_router.include_router(plants.router, prefix="/plants", tags=["plants"])
api_router.include_router(orders.router, prefix="/orders", tags=["orders"])
api_router.include_router(shops.router, prefix="/shops", tags=["shops"])
api_router.include_router(stats.router, prefix="/stats", tags=["stats"])
api_router.include_router(files.router, prefix="/files", tags=["files"])
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])


