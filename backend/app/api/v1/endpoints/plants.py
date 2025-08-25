from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
import math

from app.core.database import get_db
from app.models import Plant, Category, PlantImage
from app.schemas.plant import PlantResponse, PlantDetailResponse, PlantListResponse

router = APIRouter()


@router.get("/", response_model=PlantListResponse)
def get_plants(
    search: Optional[str] = Query(None, description="Search by plant name"),
    category: Optional[int] = Query(None, description="Filter by category ID"),
    is_trending: Optional[bool] = Query(None, description="Filter trending plants"),
    page: int = Query(0, ge=0, description="Page number"),
    size: int = Query(10, ge=1, le=100, description="Page size"),
    sort: Optional[str] = Query("name", description="Sort by: name, price, created_at"),
    db: Session = Depends(get_db)
):
    """
    Get paginated list of plants with filtering and sorting options.
    """
    query = db.query(Plant)
    
    # Apply filters
    if search:
        query = query.filter(Plant.name.ilike(f"%{search}%"))
    
    if category:
        query = query.filter(Plant.category_id == category)
    
    if is_trending is not None:
        query = query.filter(Plant.is_trending == is_trending)
    
    # Apply sorting
    if sort == "price":
        query = query.order_by(Plant.price)
    elif sort == "price_desc":
        query = query.order_by(Plant.price.desc())
    elif sort == "created_at":
        query = query.order_by(Plant.created_at.desc())
    elif sort == "trending":
        query = query.order_by(Plant.is_trending.desc(), Plant.name)
    else:
        query = query.order_by(Plant.name)
    
    # Get total count
    total = query.count()
    
    # Apply pagination
    plants = query.offset(page * size).limit(size).all()
    
    # Convert to response models
    plant_responses = []
    for plant in plants:
        plant_response = PlantResponse(
            id=plant.id,
            name=plant.name,
            slug=plant.slug,
            cover_image=plant.cover_image,
            price=plant.price,
            discount_percent=plant.discount_percent,
            is_trending=plant.is_trending
        )
        plant_responses.append(plant_response)
    
    # Create pageable info
    pageable = {
        "page": page,
        "size": size,
        "totalElements": total,
        "totalPages": math.ceil(total / size) if total > 0 else 0
    }
    
    return PlantListResponse(content=plant_responses, pageable=pageable)


@router.get("/{plant_id}", response_model=PlantDetailResponse)
def get_plant_detail(plant_id: int, db: Session = Depends(get_db)):
    """
    Get detailed information about a specific plant.
    """
    plant = db.query(Plant).filter(Plant.id == plant_id).first()
    if not plant:
        raise HTTPException(status_code=404, detail="Plant not found")
    
    # Get plant images
    images = db.query(PlantImage).filter(PlantImage.plant_id == plant_id).order_by(PlantImage.order_index).all()
    
    # Convert images to response model
    image_responses = []
    for image in images:
        image_response = {
            "id": image.id,
            "url": image.url,
            "order_index": image.order_index
        }
        image_responses.append(image_response)
    
    return PlantDetailResponse(
        id=plant.id,
        name=plant.name,
        slug=plant.slug,
        description=plant.description,
        price=plant.price,
        discount_percent=plant.discount_percent,
        is_trending=plant.is_trending,
        category_id=plant.category_id,
        images=image_responses,
        created_at=plant.created_at,
        updated_at=plant.updated_at
    )


