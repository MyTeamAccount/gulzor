from app.core.database import SessionLocal
from app.models import Shop

def update_shops():
    db = SessionLocal()
    try:
        # Update shop data
        shops_data = [
            {
                "id": 1,
                "name": "Gulzor Do'kon",
                "location_text": "Tashkent, Chilonzor",
                "lat": 41.2995,
                "lng": 69.2401,
                "cover_image": "https://cdn.sanity.io/images/9zm36frz/staging/ba470226cd701fa502ee04df30c88e53ecef58a6-1600x1200.jpg?w=1200&q=80&auto=format"
            },
            {
                "id": 2,
                "name": "Green Garden",
                "location_text": "Tashkent, Yunusabad",
                "lat": 41.3673,
                "lng": 69.2874,
                "cover_image": "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1200&q=80&auto=format"
            },
            {
                "id": 3,
                "name": "Plant Paradise",
                "location_text": "Tashkent, Mirabad",
                "lat": 41.3111,
                "lng": 69.2797,
                "cover_image": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80&auto=format"
            },
            {
                "id": 4,
                "name": "Flower World",
                "location_text": "Tashkent, Sergeli",
                "lat": 41.2044,
                "lng": 69.2167,
                "cover_image": "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&q=80&auto=format"
            }
        ]
        
        for shop_data in shops_data:
            shop = db.query(Shop).filter(Shop.id == shop_data["id"]).first()
            if shop:
                shop.name = shop_data["name"]
                shop.location_text = shop_data["location_text"]
                shop.lat = shop_data["lat"]
                shop.lng = shop_data["lng"]
                shop.cover_image = shop_data["cover_image"]
                print(f"Updated shop: {shop.name}")
            else:
                print(f"Shop with ID {shop_data['id']} not found")
        
        db.commit()
        print("All shops updated successfully!")
        
    except Exception as e:
        print(f"Error updating shops: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    update_shops()
