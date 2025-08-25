# Gulzor Plant Marketplace

A modern plant marketplace built with FastAPI backend and React frontend.

## Features

- 🌿 Plant catalog with categories and search
- 🛒 Order management system
- 📊 Real-time statistics
- 🏪 Shop locations
- 💰 Discount and pricing system
- 📱 Responsive design

## Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **Alembic** - Database migrations
- **SQLite** - Database (can be switched to PostgreSQL)
- **Pydantic** - Data validation

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations

## Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- Git

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd GulzorMarket
   ```

2. **Install Python dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. **Run database migrations**
   ```bash
   alembic upgrade head
   ```

4. **Seed the database**
   ```bash
   python seed.py
   ```

5. **Start the backend server**
   ```bash
   uvicorn app.main:app --reload
   ```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. **Install Node.js dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

### Using Docker

1. **Start all services**
   ```bash
   docker-compose up --build
   ```

2. **Run migrations and seed data**
   ```bash
   docker-compose exec backend alembic upgrade head
   docker-compose exec backend python seed.py
   ```

## API Endpoints

### Home Page
- `GET /api/v1/home` - Get home page data (trending, carousel, stats, shops)

### Plants
- `GET /api/v1/plants` - Get paginated list of plants with filtering
- `GET /api/v1/plants/{id}` - Get plant details

### Orders
- `POST /api/v1/orders` - Create a new order
- `GET /api/v1/orders` - Get paginated list of orders
- `GET /api/v1/users/{user_id}/orders` - Get user orders

### Statistics
- `GET /api/v1/stats/top` - Get top statistics

### Shops
- `GET /api/v1/shops` - Get list of shops

## Example API Calls

### Get Home Page Data
```bash
curl http://localhost:8000/api/v1/home
```

### Create Order
```bash
curl -X POST http://localhost:8000/api/v1/orders \
  -H "Content-Type: application/json" \
  -d '{
    "user": {
      "name": "Alisher",
      "phone": "+998901234567",
      "address": "Toshkent, Shayhontohur"
    },
    "items": [
      {"plant_id": 1, "quantity": 2}
    ]
  }'
```

### Get Plants with Filtering
```bash
curl "http://localhost:8000/api/v1/plants?search=monstera&is_trending=true&page=0&size=10"
```

## Database Schema

### Core Tables
- **plants** - Plant catalog with pricing and discounts
- **categories** - Plant categories
- **plant_images** - Plant image gallery
- **users** - Customer information
- **orders** - Order management
- **order_items** - Order line items
- **shops** - Shop locations

### Key Features
- Price stored in smallest currency unit (UZS)
- Automatic discount calculations
- Free delivery by default
- Order status tracking
- Image management with ordering

## Business Logic

### Pricing Rules
- `unit_price = plant.price`
- `discount_amount = floor(unit_price * discount_percent / 100)`
- `order_item_total = (unit_price - discount_amount) * quantity`
- `total_amount = sum(order_item_total for all items) + delivery_fee`

### Order Status
- `PENDING` - Order received
- `CONFIRMED` - Order confirmed
- `IN_PROGRESS` - Order being processed
- `DELIVERED` - Order delivered

## Development

### Adding New Endpoints
1. Create schema in `app/schemas/`
2. Add endpoint in `app/api/v1/endpoints/`
3. Update API router in `app/api/v1/api.py`
4. Add tests if needed

### Database Changes
1. Update models in `app/models/`
2. Generate migration: `alembic revision --autogenerate -m "description"`
3. Apply migration: `alembic upgrade head`

### Frontend Development
- Components in `src/components/`
- Pages in `src/pages/`
- API services in `src/services/`
- Styling with Tailwind CSS

## Environment Variables

Create a `.env` file in the backend directory:

```env
DATABASE_URL=sqlite:///./gulzor.db
BACKEND_CORS_ORIGINS=http://localhost:5173,http://localhost:3000
APP_ENV=development
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
