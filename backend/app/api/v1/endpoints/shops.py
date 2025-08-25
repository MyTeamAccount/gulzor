from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.models import Shop
from app.schemas.shop import ShopResponse

router = APIRouter()


@router.get("/", response_model=List[ShopResponse])
def get_shops(db: Session = Depends(get_db)):
    """
    Get list of all shops.
    """
    shops = db.query(Shop).all()
    return shops
