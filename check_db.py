import sqlite3
import os

def check_database():
    # Check if database exists in backend folder
    db_path = 'backend/gulzor.db'
    if not os.path.exists(db_path):
        print(f"Database not found at: {db_path}")
        return
    
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    print("=== Database Users ===")
    cursor.execute("SELECT id, name, phone, email, address, created_at FROM users ORDER BY id DESC LIMIT 10")
    users = cursor.fetchall()
    
    for user in users:
        print(f"ID: {user[0]}, Name: {user[1]}, Phone: {user[2]}, Email: {user[3]}, Address: {user[4]}, Created: {user[5]}")
    
    print("\n=== Database Orders ===")
    cursor.execute("SELECT id, user_id, total_amount, status, created_at FROM orders ORDER BY id DESC LIMIT 10")
    orders = cursor.fetchall()
    
    for order in orders:
        print(f"Order ID: {order[0]}, User ID: {order[1]}, Total: {order[2]}, Status: {order[3]}, Created: {order[4]}")
    
    conn.close()

if __name__ == "__main__":
    check_database()
