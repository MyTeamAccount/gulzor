from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
import math

from app.core.database import get_db
from app.models import Order, OrderItem, Plant, User
from app.schemas.order import OrderCreate, OrderResponse, OrderListResponse, OrderCreateResponse

router = APIRouter()


@router.post("/", response_model=OrderCreateResponse, status_code=201)
def create_order(order_data: OrderCreate, db: Session = Depends(get_db)):
    """
    Create a new order with business logic for pricing and discounts.
    """
    # Find or create user
    user = db.query(User).filter(User.phone == order_data.user.phone).first()
    if not user:
        user = User(
            name=order_data.user.name,
            phone=order_data.user.phone
        )
        db.add(user)
        db.flush()  # Get the user ID
    
    # Calculate order totals
    total_amount = 0
    discount_amount = 0
    delivery_fee = 0  # Default to free delivery
    
    # Create order
    order = Order(
        user_id=user.id,
        total_amount=0,  # Will be calculated
        discount_amount=0,  # Will be calculated
        delivery_fee=delivery_fee,
        status="PENDING"
    )
    db.add(order)
    db.flush()  # Get the order ID
    
    # Process order items
    for item_data in order_data.items:
        plant = db.query(Plant).filter(Plant.id == item_data.plant_id).first()
        if not plant:
            raise HTTPException(status_code=404, detail=f"Plant with ID {item_data.plant_id} not found")
        
        # Calculate item totals
        unit_price = plant.price
        item_discount_amount = int(unit_price * plant.discount_percent / 100)
        item_total = (unit_price - item_discount_amount) * item_data.quantity
        
        # Create order item
        order_item = OrderItem(
            order_id=order.id,
            plant_id=item_data.plant_id,
            unit_price=unit_price,
            quantity=item_data.quantity,
            discount_percent=plant.discount_percent
        )
        db.add(order_item)
        
        # Accumulate totals
        total_amount += item_total
        discount_amount += item_discount_amount * item_data.quantity
    
    # Update order totals
    order.total_amount = total_amount
    order.discount_amount = discount_amount
    
    db.commit()
    
    return OrderCreateResponse(
        order_id=order.id,
        status=order.status,
        applied_discount=discount_amount > 0,
        delivery_free=delivery_fee == 0,
        message="Order received"
    )


@router.get("/", response_model=OrderListResponse)
def get_orders(
    user_id: Optional[int] = Query(None, description="Filter by user ID"),
    phone: Optional[str] = Query(None, description="Filter by user phone"),
    page: int = Query(0, ge=0, description="Page number"),
    size: int = Query(10, ge=1, le=100, description="Page size"),
    db: Session = Depends(get_db)
):
    """
    Get paginated list of orders with filtering options.
    """
    query = db.query(Order)
    
    # Apply filters
    if user_id:
        query = query.filter(Order.user_id == user_id)
    
    if phone:
        user = db.query(User).filter(User.phone == phone).first()
        if user:
            query = query.filter(Order.user_id == user.id)
    
    # Get total count
    total = query.count()
    
    # Apply pagination and ordering
    orders = query.order_by(Order.created_at.desc()).offset(page * size).limit(size).all()
    
    # Convert to response models
    order_responses = []
    for order in orders:
        # Get order items
        items = db.query(OrderItem).filter(OrderItem.order_id == order.id).all()
        item_responses = []
        for item in items:
            item_response = {
                "id": item.id,
                "plant_id": item.plant_id,
                "unit_price": item.unit_price,
                "quantity": item.quantity,
                "discount_percent": item.discount_percent
            }
            item_responses.append(item_response)
        
        order_response = OrderResponse(
            id=order.id,
            user_id=order.user_id,
            total_amount=order.total_amount,
            discount_amount=order.discount_amount,
            delivery_fee=order.delivery_fee,
            status=order.status,
            created_at=order.created_at,
            delivery_free=order.delivery_free,
            applied_discount=order.applied_discount,
            items=item_responses
        )
        order_responses.append(order_response)
    
    # Create pageable info
    pageable = {
        "page": page,
        "size": size,
        "totalElements": total,
        "totalPages": math.ceil(total / size) if total > 0 else 0
    }
    
    return OrderListResponse(content=order_responses, pageable=pageable)


@router.get("/users/{user_id}/orders", response_model=OrderListResponse)
def get_user_orders(
    user_id: int,
    page: int = Query(0, ge=0, description="Page number"),
    size: int = Query(10, ge=1, le=100, description="Page size"),
    db: Session = Depends(get_db)
):
    """
    Get orders for a specific user.
    """
    # Check if user exists
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Get orders for user
    query = db.query(Order).filter(Order.user_id == user_id)
    total = query.count()
    orders = query.order_by(Order.created_at.desc()).offset(page * size).limit(size).all()
    
    # Convert to response models
    order_responses = []
    for order in orders:
        # Get order items
        items = db.query(OrderItem).filter(OrderItem.order_id == order.id).all()
        item_responses = []
        for item in items:
            item_response = {
                "id": item.id,
                "plant_id": item.plant_id,
                "unit_price": item.unit_price,
                "quantity": item.quantity,
                "discount_percent": item.discount_percent
            }
            item_responses.append(item_response)
        
        order_response = OrderResponse(
            id=order.id,
            user_id=order.user_id,
            total_amount=order.total_amount,
            discount_amount=order.discount_amount,
            delivery_fee=order.delivery_fee,
            status=order.status,
            created_at=order.created_at,
            delivery_free=order.delivery_free,
            applied_discount=order.applied_discount,
            items=item_responses
        )
        order_responses.append(order_response)
    
    # Create pageable info
    pageable = {
        "page": page,
        "size": size,
        "totalElements": total,
        "totalPages": math.ceil(total / size) if total > 0 else 0
    }
    
    return OrderListResponse(content=order_responses, pageable=pageable)


