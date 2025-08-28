from sqlalchemy import String, DateTime, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from datetime import datetime, timedelta
import jwt
from passlib.context import CryptContext

from app.core.database import Base
from app.core.config import settings

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    phone: Mapped[str] = mapped_column(String(50), nullable=False, unique=True, index=True)
    email: Mapped[str | None] = mapped_column(String(255), nullable=True)
    address: Mapped[str | None] = mapped_column(Text, nullable=True)
    password_hash: Mapped[str | None] = mapped_column(String(255), nullable=True)  # Made optional
    current_token: Mapped[str | None] = mapped_column(String(500), nullable=True)  # Store current token
    token_expires_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)  # Token expiration
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)
    last_login: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)

    # Relationships
    orders = relationship("Order", back_populates="user")

    def verify_password(self, plain_password: str) -> bool:
        """Verify a password against the hash."""
        if not self.password_hash:
            return False
        return pwd_context.verify(plain_password, self.password_hash)

    def get_password_hash(self, password: str) -> str:
        """Hash a password."""
        return pwd_context.hash(password)

    def create_access_token(self) -> str:
        """Create a JWT access token for the user."""
        payload = {
            "sub": str(self.id),
            "phone": self.phone,
            "name": self.name,
            "exp": datetime.utcnow() + timedelta(days=settings.ACCESS_TOKEN_EXPIRE_DAYS)
        }
        token = jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
        
        # Save token to database
        self.current_token = token
        self.token_expires_at = datetime.utcnow() + timedelta(days=settings.ACCESS_TOKEN_EXPIRE_DAYS)
        
        return token

    def is_token_valid(self) -> bool:
        """Check if current token is valid."""
        if not self.current_token or not self.token_expires_at:
            return False
        return datetime.utcnow() < self.token_expires_at

    @staticmethod
    def verify_token(token: str) -> dict | None:
        """Verify and decode a JWT token."""
        try:
            payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
            return payload
        except jwt.PyJWTError:
            return None

    def __repr__(self):
        return f"<User(id={self.id}, name='{self.name}', phone='{self.phone}')>"
