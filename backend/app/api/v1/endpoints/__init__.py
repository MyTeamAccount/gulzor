from .plants import router as plants_router
from .orders import router as orders_router
from .home import router as home_router
from .stats import router as stats_router
from .shops import router as shops_router

__all__ = [
    "plants_router",
    "orders_router", 
    "home_router",
    "stats_router",
    "shops_router"
]


