from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime


class UserCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    phone: str = Field(..., min_length=1, max_length=50)
    email: Optional[EmailStr] = None
    password_hash: Optional[str] = None


class UserResponse(BaseModel):
    id: int
    name: str
    phone: str
    email: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True
