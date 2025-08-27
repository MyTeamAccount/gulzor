#!/usr/bin/env python3
"""
Seed script to populate the database with sample data.
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy.orm import Session
from app.core.database import SessionLocal, engine
from app.models import Category, Plant, PlantImage, Shop, User, Order, OrderItem
from datetime import datetime


def create_categories(db: Session):
    """Create sample categories."""
    categories = [
        Category(name="Indoor Plants", slug="indoor-plants"),
        Category(name="Outdoor Plants", slug="outdoor-plants"),
        Category(name="Flowering Plants", slug="flowering-plants"),
    ]
    
    for category in categories:
        db.add(category)
    db.commit()
    return categories


def create_plants(db: Session, categories):
    """Create sample plants."""
    plants = [
        # Indoor Plants
        Plant(
            name="Monstera Deliciosa",
            slug="monstera-deliciosa",
            description="A popular tropical plant known for its distinctive leaves with natural holes.",
            price=150000,  # 150,000 UZS
            discount_percent=10,
            is_trending=True,
            category_id=categories[0].id,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        ),
        Plant(
            name="Snake Plant",
            slug="snake-plant",
            description="A hardy indoor plant that purifies air and requires minimal care.",
            price=80000,
            discount_percent=0,
            is_trending=True,
            category_id=categories[0].id,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        ),
        Plant(
            name="Peace Lily",
            slug="peace-lily",
            description="Beautiful flowering plant that helps purify indoor air.",
            price=120000,
            discount_percent=15,
            is_trending=False,
            category_id=categories[0].id,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        ),
        Plant(
            name="ZZ Plant",
            slug="zz-plant",
            description="Low-maintenance plant perfect for beginners.",
            price=95000,
            discount_percent=5,
            is_trending=True,
            category_id=categories[0].id,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        ),
        
        # Outdoor Plants
        Plant(
            name="Rose Bush",
            slug="rose-bush",
            description="Classic flowering shrub with beautiful blooms.",
            price=200000,
            discount_percent=20,
            is_trending=True,
            category_id=categories[1].id,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        ),
        Plant(
            name="Lavender",
            slug="lavender",
            description="Aromatic herb with purple flowers.",
            price=75000,
            discount_percent=0,
            is_trending=False,
            category_id=categories[1].id,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        ),
        Plant(
            name="Hydrangea",
            slug="hydrangea",
            description="Beautiful flowering shrub with large flower heads.",
            price=180000,
            discount_percent=10,
            is_trending=True,
            category_id=categories[1].id,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        ),
        
        # Flowering Plants
        Plant(
            name="Orchid",
            slug="orchid",
            description="Elegant flowering plant with exotic blooms.",
            price=250000,
            discount_percent=25,
            is_trending=True,
            category_id=categories[2].id,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        ),
        Plant(
            name="Tulip Bulbs",
            slug="tulip-bulbs",
            description="Spring flowering bulbs in various colors.",
            price=60000,
            discount_percent=0,
            is_trending=False,
            category_id=categories[2].id,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        ),
        Plant(
            name="Daffodil",
            slug="daffodil",
            description="Bright yellow spring flowers.",
            price=45000,
            discount_percent=15,
            is_trending=False,
            category_id=categories[2].id,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        ),
    ]
    
    for plant in plants:
        db.add(plant)
    db.commit()
    return plants


def create_plant_images(db: Session, plants):
    """Create sample plant images."""
    sample_images = [
        "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1719266906-live-majesty-palm-plant-w-grow-pot-xl-6679ee546c94b.jpg?crop=0.803xw:1.00xh;0.0994xw,0&resize=980:*",
        "https://www.elfinview.com/wp-content/uploads/2024/06/Calathea-Tropical-Indoor-Plants-919x1024.webp",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0B1UQ_9ySHp96Hp69nxPP7byyWI0PzNkCGA&s",
        "https://www.elfinview.com/wp-content/uploads/2024/06/Calathea-Tropical-Indoor-Plants-919x1024.webp",
        "https://cdn.shopify.com/s/files/1/0579/4794/7188/files/zz_plant_b05946da-47a6-4de4-b27c-37fcdb404e00_1024x1024.jpg?v=1670944678",
        "https://www.elfinview.com/wp-content/uploads/2024/06/Calathea-Tropical-Indoor-Plants-919x1024.webp",
         "https://cdn.shopify.com/s/files/1/0579/4794/7188/files/zz_plant_b05946da-47a6-4de4-b27c-37fcdb404e00_1024x1024.jpg?v=1670944678",
        "https://www.elfinview.com/wp-content/uploads/2024/06/Calathea-Tropical-Indoor-Plants-919x1024.webp",
         "https://cdn.shopify.com/s/files/1/0579/4794/7188/files/zz_plant_b05946da-47a6-4de4-b27c-37fcdb404e00_1024x1024.jpg?v=1670944678",
        "https://www.elfinview.com/wp-content/uploads/2024/06/Calathea-Tropical-Indoor-Plants-919x1024.webp",
    ]
    
    for i, plant in enumerate(plants):
        # Add 2-3 images per plant
        for j in range(2):
            image = PlantImage(
                plant_id=plant.id,
                url=sample_images[(i + j) % len(sample_images)],
                order_index=j
            )
            db.add(image)
    
    db.commit()


def create_shops(db: Session):
    """Create sample shops."""
    shops = [
        Shop(
            name="Gulzor Do'kon",
            location_text="Tashkent, Chilonzor",
            lat=41.2995,
            lng=69.2401,
            cover_image="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400"
        ),
        Shop(
            name="Green Garden",
            location_text="Tashkent, Yunusabad",
            lat=41.3671,
            lng=69.2872,
            cover_image="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400"
        ),
        Shop(
            name="Plant Paradise",
            location_text="Tashkent, Shayhontohur",
            lat=41.3111,
            lng=69.2797,
            cover_image="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400"
        ),
        Shop(
            name="Flower World",
            location_text="Tashkent, Sergeli",
            lat=41.2044,
            lng=69.2167,
            cover_image="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400"
        ),
    ]
    
    for shop in shops:
        db.add(shop)
    db.commit()
    return shops


def create_users(db: Session):
    """Create sample users."""
    users = [
        User(
            name="Alisher Karimov",
            phone="+998901234567",
            email="alisher@example.com",
            created_at=datetime.utcnow()
        ),
        User(
            name="Malika Azizova",
            phone="+998901234568",
            email="malika@example.com",
            created_at=datetime.utcnow()
        ),
    ]
    
    for user in users:
        db.add(user)
    db.commit()
    return users


def create_orders(db: Session, users, plants):
    """Create sample orders."""
    orders = [
        Order(
            user_id=users[0].id,
            total_amount=135000,  # 150000 - 10% discount
            discount_amount=15000,
            delivery_fee=0,
            status="PENDING",
            created_at=datetime.utcnow()
        ),
        Order(
            user_id=users[1].id,
            total_amount=204000,  # 240000 - 15% discount
            discount_amount=36000,
            delivery_fee=0,
            status="CONFIRMED",
            created_at=datetime.utcnow()
        ),
        Order(
            user_id=users[0].id,
            total_amount=80000,
            discount_amount=0,
            delivery_fee=0,
            status="DELIVERED",
            created_at=datetime.utcnow()
        ),
    ]
    
    for order in orders:
        db.add(order)
    db.commit()
    
    # Create order items
    order_items = [
        OrderItem(
            order_id=orders[0].id,
            plant_id=plants[0].id,  # Monstera
            unit_price=150000,
            quantity=1,
            discount_percent=10
        ),
        OrderItem(
            order_id=orders[1].id,
            plant_id=plants[4].id,  # Rose Bush
            unit_price=200000,
            quantity=1,
            discount_percent=20
        ),
        OrderItem(
            order_id=orders[2].id,
            plant_id=plants[1].id,  # Snake Plant
            unit_price=80000,
            quantity=1,
            discount_percent=0
        ),
    ]
    
    for item in order_items:
        db.add(item)
    db.commit()


def main():
    """Main seeding function."""
    print("🌱 Starting database seeding...")
    
    db = SessionLocal()
    try:
        # Create categories
        print("📂 Creating categories...")
        categories = create_categories(db)
        print(f"✅ Created {len(categories)} categories")
        
        # Create plants
        print("🌿 Creating plants...")
        plants = create_plants(db, categories)
        print(f"✅ Created {len(plants)} plants")
        
        # Create plant images
        print("🖼️ Creating plant images...")
        create_plant_images(db, plants)
        print("✅ Created plant images")
        
        # Create shops
        print("🏪 Creating shops...")
        shops = create_shops(db)
        print(f"✅ Created {len(shops)} shops")
        
        # Create users
        print("👥 Creating users...")
        users = create_users(db)
        print(f"✅ Created {len(users)} users")
        
        # Create orders
        print("📦 Creating orders...")
        create_orders(db, users, plants)
        print("✅ Created orders and order items")
        
        print("🎉 Database seeding completed successfully!")
        
    except Exception as e:
        print(f"❌ Error during seeding: {e}")
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    main()


