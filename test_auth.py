import requests
import json

# Test authentication endpoints
BASE_URL = "http://localhost:8000/api/v1"

def test_auth():
    print("Testing logout and re-login functionality...")
    
    # Test first user login
    print("\n=== TESTING FIRST USER LOGIN ===")
    login_data_1 = {
        "phone": "+998111111111",
        "name": "First Test User",
        "email": "first@example.com",
        "address": "First Test Address"
    }
    
    try:
        print("1. Testing login with first phone...")
        response = requests.post(f"{BASE_URL}/auth/login", json=login_data_1)
        print(f"Login status: {response.status_code}")
        if response.status_code == 200:
            print("First user login successful!")
            token_data_1 = response.json()
            token_1 = token_data_1.get('access_token')
            user_id_1 = token_data_1.get('user_id')
            print(f"User ID: {user_id_1}, Token: {token_1[:50]}...")
        else:
            print(f"First user login failed: {response.text}")
            return
    except Exception as e:
        print(f"First user login error: {e}")
        return
    
    # Test first user orders
    try:
        print("\n2. Testing first user orders...")
        headers_1 = {"Authorization": f"Bearer {token_1}"}
        response = requests.get(f"{BASE_URL}/orders/", headers=headers_1)
        print(f"Orders status: {response.status_code}")
        if response.status_code == 200:
            orders_1 = response.json()
            print(f"First user orders count: {len(orders_1.get('content', []))}")
        else:
            print(f"First user orders failed: {response.text}")
    except Exception as e:
        print(f"First user orders error: {e}")
    
    # Create order for first user
    try:
        print("\n3. Creating order for first user...")
        order_data_1 = {
            "user": {
                "name": "First Test User",
                "phone": "+998111111111",
                "address": "First Test Address"
            },
            "items": [
                {
                    "plant_id": 1,
                    "quantity": 1
                }
            ]
        }
        response = requests.post(f"{BASE_URL}/orders/", json=order_data_1)
        print(f"Order creation status: {response.status_code}")
        if response.status_code == 201:
            print("First user order created successfully!")
        else:
            print(f"First user order creation failed: {response.text}")
    except Exception as e:
        print(f"First user order creation error: {e}")
    
    # Test second user login (different phone)
    print("\n=== TESTING SECOND USER LOGIN ===")
    login_data_2 = {
        "phone": "+998222222222",
        "name": "Second Test User",
        "email": "second@example.com",
        "address": "Second Test Address"
    }
    
    try:
        print("4. Testing login with second phone...")
        response = requests.post(f"{BASE_URL}/auth/login", json=login_data_2)
        print(f"Login status: {response.status_code}")
        if response.status_code == 200:
            print("Second user login successful!")
            token_data_2 = response.json()
            token_2 = token_data_2.get('access_token')
            user_id_2 = token_data_2.get('user_id')
            print(f"User ID: {user_id_2}, Token: {token_2[:50]}...")
        else:
            print(f"Second user login failed: {response.text}")
            return
    except Exception as e:
        print(f"Second user login error: {e}")
        return
    
    # Test second user orders (should be empty)
    try:
        print("\n5. Testing second user orders (should be empty)...")
        headers_2 = {"Authorization": f"Bearer {token_2}"}
        response = requests.get(f"{BASE_URL}/orders/", headers=headers_2)
        print(f"Orders status: {response.status_code}")
        if response.status_code == 200:
            orders_2 = response.json()
            print(f"Second user orders count: {len(orders_2.get('content', []))}")
        else:
            print(f"Second user orders failed: {response.text}")
    except Exception as e:
        print(f"Second user orders error: {e}")
    
    # Test first user token is now invalid
    try:
        print("\n6. Testing first user token is now invalid...")
        response = requests.get(f"{BASE_URL}/orders/", headers=headers_1)
        print(f"Orders status: {response.status_code}")
        if response.status_code == 401:
            print("✅ First user token is now invalid (as expected)")
        else:
            print(f"❌ First user token is still valid: {response.status_code}")
    except Exception as e:
        print(f"First user token test error: {e}")
    
    # Test re-login with first user
    print("\n=== TESTING RE-LOGIN WITH FIRST USER ===")
    try:
        print("7. Testing re-login with first phone...")
        response = requests.post(f"{BASE_URL}/auth/login", json=login_data_1)
        print(f"Re-login status: {response.status_code}")
        if response.status_code == 200:
            print("First user re-login successful!")
            token_data_1_new = response.json()
            token_1_new = token_data_1_new.get('access_token')
            user_id_1_new = token_data_1_new.get('user_id')
            print(f"User ID: {user_id_1_new}, New Token: {token_1_new[:50]}...")
            
            # Check if token is different
            if token_1 != token_1_new:
                print("✅ New token is different from old token")
            else:
                print("❌ New token is same as old token")
        else:
            print(f"First user re-login failed: {response.text}")
    except Exception as e:
        print(f"First user re-login error: {e}")
    
    # Test first user orders with new token
    try:
        print("\n8. Testing first user orders with new token...")
        headers_1_new = {"Authorization": f"Bearer {token_1_new}"}
        response = requests.get(f"{BASE_URL}/orders/", headers=headers_1_new)
        print(f"Orders status: {response.status_code}")
        if response.status_code == 200:
            orders_1_new = response.json()
            print(f"First user orders count: {len(orders_1_new.get('content', []))}")
        else:
            print(f"First user orders failed: {response.text}")
    except Exception as e:
        print(f"First user orders error: {e}")
    
    # Summary
    print(f"\n=== SUMMARY ===")
    print(f"First user ID: {user_id_1}, Phone: +998111111111")
    print(f"Second user ID: {user_id_2}, Phone: +998222222222")
    print("Each user should have their own separate orders and tokens!")

if __name__ == "__main__":
    test_auth()
