from sqlalchemy import String, Integer, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base


class PlantImage(Base):
    __tablename__ = "plant_images"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    plant_id: Mapped[int] = mapped_column(ForeignKey("plants.id", ondelete="CASCADE"), nullable=False, index=True)
    url: Mapped[str] = mapped_column(String(1024), nullable=False)
    order_index: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    # Relationships
    plant = relationship("Plant", back_populates="images")


    def __repr__(self):
        return f"<PlantImage(id={self.id}, plant_id={self.plant_id}, url='{self.url}')>"
