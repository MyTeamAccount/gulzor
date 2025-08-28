from pydantic import BaseModel
from typing import Optional


class PhoneLogin(BaseModel):
    phone: str
    name: Optional[str] = None
    email: Optional[str] = None
    address: Optional[str] = None


class TokenResponse(BaseModel):
    access_token: str
    user_id: int
    user_name: str
    user_phone: str


class UserProfile(BaseModel):
    id: int
    name: str
    phone: str
    email: Optional[str] = None
    address: Optional[str] = None
