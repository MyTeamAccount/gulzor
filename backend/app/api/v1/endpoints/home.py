from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.core.database import get_db
from app.models import Plant, Shop, Order
from app.schemas.home import HomeResponse, TopStatResponse, TrendingPlantResponse, CarouselPlantResponse
from app.schemas.shop import ShopResponse

router = APIRouter()


@router.get("/", response_model=HomeResponse)
def get_home_data(db: Session = Depends(get_db)):
    """
    Get home page data including trending plants, carousel, stats, and shops.
    """
    # Get trending plants (limit to 6)
    trending_plants = db.query(Plant).filter(Plant.is_trending == True).limit(6).all()
    trending_responses = []
    for plant in trending_plants:
        trending_response = TrendingPlantResponse(
            id=plant.id,
            name=plant.name,
            cover_image=plant.cover_image or ""
        )
        trending_responses.append(trending_response)
    
    # Get carousel plants (limit to 12, prioritize trending and discounted)
    carousel_plants = db.query(Plant).filter(
        (Plant.is_trending == True) | (Plant.discount_percent > 0)
    ).order_by(Plant.is_trending.desc(), Plant.discount_percent.desc()).limit(12).all()
    
    carousel_responses = []
    for plant in carousel_plants:
        carousel_response = CarouselPlantResponse(
            id=plant.id,
            name=plant.name,
            price=plant.price,
            discount_percent=plant.discount_percent,
            cover_image=plant.cover_image or "",
            is_trending=plant.is_trending
        )
        carousel_responses.append(carousel_response)
    
    # Get top stats
    total_orders = db.query(func.count(Order.id)).scalar() or 0
    happy_customers = db.query(func.count(func.distinct(Order.user_id))).scalar() or 0
    top_sellers = db.query(func.count(func.distinct(Plant.id))).filter(Plant.is_trending == True).scalar() or 0
    
    top_stats = [
        TopStatResponse(key="total_orders", label="Total orders", value=total_orders),
        TopStatResponse(key="happy_customers", label="Happy customers", value=happy_customers),
        TopStatResponse(key="top_sellers", label="Top sellers", value=top_sellers)
    ]
    
    # Get shops
    shops = db.query(Shop).limit(10).all()
    shop_responses = []
    for shop in shops:
        shop_response = ShopResponse(
            id=shop.id,
            name=shop.name,
            location_text=shop.location_text,
            lat=shop.lat,
            lng=shop.lng,
            cover_image=shop.cover_image
        )
        shop_responses.append(shop_response)
    
    return HomeResponse(
        trending=trending_responses,
        carousel=carousel_responses,
        top_stats=top_stats,
        shops=shop_responses
    )
