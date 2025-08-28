from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from datetime import datetime

from app.core.database import get_db
from app.models.user import User
from app.schemas.auth import PhoneLogin, TokenResponse, UserProfile

router = APIRouter()
security = HTTPBearer()


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
) -> User:
    """Get current user from JWT token."""
    token = credentials.credentials
    payload = User.verify_token(token)
    
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    user_id = int(payload.get("sub"))
    user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Check if token is still valid in database
    if not user.is_token_valid():
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token expired",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    return user


@router.post("/login", response_model=TokenResponse)
def login(phone_data: PhoneLogin, db: Session = Depends(get_db)):
    """Login or auto-register user by phone number."""
    phone = phone_data.phone
    
    # Find user by phone
    user = db.query(User).filter(User.phone == phone).first()
    
    if not user:
        # Auto-create new user if phone doesn't exist
        user = User(
            name=phone_data.name or f"User {phone[-4:]}",  # Use last 4 digits as name if not provided
            phone=phone,
            email=phone_data.email,
            address=phone_data.address,
            last_login=datetime.utcnow()
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        print(f"Auto-created new user: {user.name} ({user.phone})")
    else:
        # Update existing user info if provided
        if phone_data.name and phone_data.name != user.name:
            user.name = phone_data.name
        if phone_data.email and phone_data.email != user.email:
            user.email = phone_data.email
        if phone_data.address and phone_data.address != user.address:
            user.address = phone_data.address
        
        user.last_login = datetime.utcnow()
        db.commit()
        print(f"Updated existing user: {user.name} ({user.phone})")
    
    # Clear any existing tokens for this user (security measure)
    user.current_token = None
    user.token_expires_at = None
    db.commit()
    
    # Also clear tokens for any other users with the same phone (extra security)
    other_users = db.query(User).filter(User.phone == phone, User.id != user.id).all()
    for other_user in other_users:
        other_user.current_token = None
        other_user.token_expires_at = None
    db.commit()
    
    # Create new access token (this will also save it to database)
    access_token = user.create_access_token()
    db.commit()  # Save the token to database
    
    print(f"Generated new token for user: {user.name} ({user.phone}) - User ID: {user.id}")
    
    return TokenResponse(
        access_token=access_token,
        user_id=user.id,
        user_name=user.name,
        user_phone=user.phone
    )


@router.get("/profile", response_model=UserProfile)
def get_profile(current_user: User = Depends(get_current_user)):
    """Get current user profile."""
    return UserProfile(
        id=current_user.id,
        name=current_user.name,
        phone=current_user.phone,
        email=current_user.email,
        address=current_user.address
    )


@router.post("/refresh", response_model=TokenResponse)
def refresh_token(current_user: User = Depends(get_current_user)):
    """Refresh access token."""
    # Create new access token
    access_token = current_user.create_access_token()
    
    return TokenResponse(
        access_token=access_token,
        user_id=current_user.id,
        user_name=current_user.name,
        user_phone=current_user.phone
    )
