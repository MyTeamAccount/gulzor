from pydantic import BaseModel, Field
from typing import Optional


class ShopResponse(BaseModel):
    id: int
    name: str
    location_text: str
    lat: Optional[float] = None
    lng: Optional[float] = None
    cover_image: Optional[str] = None

    class Config:
        from_attributes = True


class ShopCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    location_text: str = Field(..., min_length=1, max_length=500)
    lat: Optional[float] = None
    lng: Optional[float] = None
    cover_image: Optional[str] = None


class ShopUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    location_text: Optional[str] = Field(None, min_length=1, max_length=500)
    lat: Optional[float] = None
    lng: Optional[float] = None
    cover_image: Optional[str] = None
