from sqlalchemy import Integer, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base


class OrderItem(Base):
    __tablename__ = "order_items"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    order_id: Mapped[int] = mapped_column(ForeignKey("orders.id", ondelete="CASCADE"), nullable=False, index=True)
    plant_id: Mapped[int] = mapped_column(ForeignKey("plants.id", ondelete="CASCADE"), nullable=False, index=True)
    unit_price: Mapped[int] = mapped_column(Integer, nullable=False)  # Store in smallest currency unit
    quantity: Mapped[int] = mapped_column(Integer, nullable=False)
    discount_percent: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    # Relationships
    order = relationship("Order", back_populates="items")
    plant = relationship("Plant")


    def __repr__(self):
        return f"<OrderItem(id={self.id}, order_id={self.order_id}, plant_id={self.plant_id}, quantity={self.quantity})>"
