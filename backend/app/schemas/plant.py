from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


class PlantImageResponse(BaseModel):
    id: int
    url: str
    order_index: int


class PlantResponse(BaseModel):
    id: int
    name: str
    slug: str
    cover_image: Optional[str] = None
    price: int
    discount_percent: int = 0
    is_trending: bool = False

    class Config:
        from_attributes = True


class PlantDetailResponse(BaseModel):
    id: int
    name: str
    slug: str
    description: Optional[str] = None
    price: int
    discount_percent: int = 0
    is_trending: bool = False
    category_id: Optional[int] = None
    images: List[PlantImageResponse] = []
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class PlantListResponse(BaseModel):
    content: List[PlantResponse]
    pageable: dict


class PlantCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    slug: str = Field(..., min_length=1, max_length=255)
    description: Optional[str] = None
    price: int = Field(..., gt=0)
    discount_percent: int = Field(0, ge=0, le=100)
    is_trending: bool = False
    category_id: Optional[int] = None


class PlantUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    slug: Optional[str] = Field(None, min_length=1, max_length=255)
    description: Optional[str] = None
    price: Optional[int] = Field(None, gt=0)
    discount_percent: Optional[int] = Field(None, ge=0, le=100)
    is_trending: Optional[bool] = None
    category_id: Optional[int] = None


