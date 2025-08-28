from pydantic import BaseModel
from typing import List
from .shop import ShopResponse


class TopStatResponse(BaseModel):
    key: str
    label: str
    value: int


class TrendingPlantResponse(BaseModel):
    id: int
    name: str
    cover_image: str


class CarouselPlantResponse(BaseModel):
    id: int
    name: str
    price: int
    discount_percent: int
    cover_image: str
    is_trending: bool


class HomeResponse(BaseModel):
    trending: List[TrendingPlantResponse]
    carousel: List[CarouselPlantResponse]
    top_stats: List[TopStatResponse]
    shops: List[ShopResponse]

    class Config:
        from_attributes = True
