from fastapi import APIRouter

from app.api.v1.endpoints import plants_router, orders_router, home_router, stats_router, shops_router

api_router = APIRouter()

api_router.include_router(home_router, prefix="/home", tags=["home"])
api_router.include_router(plants_router, prefix="/plants", tags=["plants"])
api_router.include_router(orders_router, prefix="/orders", tags=["orders"])
api_router.include_router(stats_router, prefix="/stats", tags=["stats"])
api_router.include_router(shops_router, prefix="/shops", tags=["shops"])


