from sqlalchemy import String, Float
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class Shop(Base):
    __tablename__ = "shops"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    location_text: Mapped[str] = mapped_column(String(500), nullable=False)
    lat: Mapped[float | None] = mapped_column(Float, nullable=True)
    lng: Mapped[float | None] = mapped_column(Float, nullable=True)
    cover_image: Mapped[str | None] = mapped_column(String(1024), nullable=True)


    def __repr__(self):
        return f"<Shop(id={self.id}, name='{self.name}', location='{self.location_text}')>"
