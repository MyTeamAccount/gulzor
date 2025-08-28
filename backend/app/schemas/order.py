from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


class OrderItemCreate(BaseModel):
    plant_id: int = Field(..., gt=0)
    quantity: int = Field(..., gt=0)


class UserInfo(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    phone: str = Field(..., min_length=1, max_length=50)
    address: Optional[str] = Field(None, min_length=1)


class OrderCreate(BaseModel):
    user: UserInfo
    items: List[OrderItemCreate] = Field(..., min_items=1)


class UserResponse(BaseModel):
    id: int
    name: str
    phone: str
    address: Optional[str] = None

    class Config:
        from_attributes = True


class PlantInfo(BaseModel):
    id: int
    name: str
    cover_image: Optional[str] = None

    class Config:
        from_attributes = True


class OrderItemResponse(BaseModel):
    id: int
    plant_id: int
    plant: Optional[PlantInfo] = None
    unit_price: int
    quantity: int
    discount_percent: int = 0

    class Config:
        from_attributes = True


class OrderResponse(BaseModel):
    id: int
    user_id: Optional[int] = None
    user: Optional[UserResponse] = None
    total_amount: int
    discount_amount: int = 0
    delivery_fee: int = 0
    status: str
    created_at: datetime
    delivery_free: bool
    applied_discount: bool
    items: List[OrderItemResponse] = []

    class Config:
        from_attributes = True


class OrderListResponse(BaseModel):
    content: List[OrderResponse]
    pageable: dict


class OrderCreateResponse(BaseModel):
    order_id: int
    status: str
    applied_discount: bool
    delivery_free: bool
    message: str = "Order received"


