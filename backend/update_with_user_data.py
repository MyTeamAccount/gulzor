from app.core.database import SessionLocal
from app.models import Shop

def update_with_user_data():
    db = SessionLocal()
    try:
        # Your new shop data from pgAdmin
        user_shops_data = [
            {
                "id": 1,
                "name": "Gulzor Do'kon",
                "location_text": "Tashkent, Chilonzor",
                "lat": 41.2995,
                "lng": 69.2401,
                "cover_image": "https://cdn.sanity.io/images/9zm36frz/staging/ba470226cd701fa502ee04df30c88e53ecef58a6-1600x1200.jpg?w=1200&q=80&auto=format"
            }
        ]
        
        for shop_data in user_shops_data:
            shop = db.query(Shop).filter(Shop.id == shop_data["id"]).first()
            if shop:
                shop.name = shop_data["name"]
                shop.location_text = shop_data["location_text"]
                shop.lat = shop_data["lat"]
                shop.lng = shop_data["lng"]
                shop.cover_image = shop_data["cover_image"]
                print(f"Updated shop with your data: {shop.name}")
                print(f"New image URL: {shop.cover_image}")
            else:
                print(f"Shop with ID {shop_data['id']} not found")
        
        db.commit()
        print("Database updated with your new data!")
        
    except Exception as e:
        print(f"Error updating shops: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    update_with_user_data()
