from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.core.database import get_db
from app.models import Order, Plant
from app.schemas.home import TopStatResponse

router = APIRouter()


@router.get("/top", response_model=list[TopStatResponse])
def get_top_stats(db: Session = Depends(get_db)):
    """
    Get top 3 aggregate stats for the homepage stat cards.
    """
    # Calculate stats
    total_orders = db.query(func.count(Order.id)).scalar() or 0
    happy_customers = db.query(func.count(func.distinct(Order.user_id))).scalar() or 0
    top_sellers = db.query(func.count(func.distinct(Plant.id))).filter(Plant.is_trending == True).scalar() or 0
    
    return [
        TopStatResponse(key="total_orders", label="Total orders", value=total_orders),
        TopStatResponse(key="happy_customers", label="Happy customers", value=happy_customers),
        TopStatResponse(key="top_sellers", label="Top sellers", value=top_sellers)
    ]
