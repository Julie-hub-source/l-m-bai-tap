# SimpleShop Ecommerce Platform

A complete, simple ecommerce system built with FastAPI (backend) and React + TypeScript (frontend).

## Features

### User Management
- User registration with validation
- Login/logout with JWT authentication
- User profile management
- Role-based access control (Customer, Admin)
- Password hashing with bcrypt

### Product Management
- Browse products with search and filters
- Admin CRUD operations for products
- Product inventory/stock management
- Multiple categories support
- Product details page

### Shopping Cart
- Add/remove products
- Update quantities
- View cart with totals
- Clear cart functionality
- Cart persistence

### Orders
- Create orders from cart
- Order status tracking (pending, processing, shipped, delivered, cancelled)
- Order history for customers
- Admin order management
- Order details and confirmation

### Admin Dashboard
- Dashboard overview with statistics
- Order management with status updates
- Product management (CRUD)
- Customer list management

## Tech Stack

### Backend
- Python 3.9+
- FastAPI - Web framework
- SQLAlchemy 2.0 - ORM
- MySQL 8.0 - Database
- JWT (python-jose) - Authentication
- bcrypt - Password hashing
- Pydantic - Data validation

### Frontend
- React 18+
- TypeScript - Type safety
- React Router - Navigation
- Axios - HTTP client
- CSS3 - Styling
- Context API - State management

## Project Structure

```
├── backend/                  # FastAPI backend
│   ├── app/
│   │   ├── models.py        # Database models
│   │   ├── schemas.py       # Pydantic schemas
│   │   ├── database.py      # Database config
│   │   ├── auth.py          # Authentication logic
│   │   ├── config.py        # Configuration
│   │   ├── main.py          # Main FastAPI app
│   │   └── routes/          # API endpoints
│   │       ├── auth.py
│   │       ├── products.py
│   │       ├── cart.py
│   │       ├── orders.py
│   │       └── users.py
│   ├── requirements.txt      # Python dependencies
│   ├── seed_db.py           # Database seeding
│   └── .env                 # Environment variables
│
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── context/         # React Context (Auth, Cart)
│   │   ├── api/             # API client
│   │   ├── styles/          # CSS files
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── package.json         # NPM dependencies
│   ├── tsconfig.json        # TypeScript config
│   ├── vite.config.ts       # Vite config
│   └── .env                 # Environment variables
│
└── README.md                # This file

```

## Getting Started

### Prerequisites
- Python 3.9+
- Node.js 16+ and npm
- MySQL 8.0+

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # Windows: .venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Update .env file:**
   ```bash
   # Update DATABASE_URL and SECRET_KEY in .env
   DATABASE_URL=mysql+pymysql://root:your_password@localhost/simpleshop
   SECRET_KEY=your_secure_key_here
   ```

5. **Create database:**
   ```bash
   mysql -u root -p
   create database simpleshop;
   exit;
   ```

6. **Seed database with sample data:**
   ```bash
   python seed_db.py
   ```

7. **Run the backend server:**
   ```bash
   uvicorn app.main:app --reload
   ```

   The backend will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Update .env file (if needed):**
   ```bash
   VITE_API_URL=http://localhost:8000
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:3000`

## Demo Credentials

### Customer Account
- Email: `customer@simpleshop.com`
- Password: `Customer@123`

### Admin Account
- Email: `admin@simpleshop.com`
- Password: `Admin@123`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user info

### Products
- `GET /api/products` - List products (with filters)
- `GET /api/products/{id}` - Get product details
- `POST /api/products` - Create product (admin)
- `PUT /api/products/{id}` - Update product (admin)
- `DELETE /api/products/{id}` - Delete product (admin)
- `GET /api/products/categories` - List categories

### Cart
- `POST /api/cart` - Add to cart
- `GET /api/cart` - Get user's cart
- `PUT /api/cart/{item_id}` - Update cart item quantity
- `DELETE /api/cart/{item_id}` - Remove from cart
- `DELETE /api/cart` - Clear cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/{id}` - Get order details
- `GET /api/orders/admin/all` - Get all orders (admin)
- `PUT /api/orders/{id}` - Update order status (admin)
- `DELETE /api/orders/{id}` - Cancel order

### Users
- `GET /api/users` - List users (admin)
- `GET /api/users/{id}` - Get user details (admin)

## Features Implemented

✅ User registration and login with JWT authentication
✅ Product browsing with search, filters, and sorting
✅ Shopping cart functionality
✅ Checkout and order placement
✅ Order history and status tracking
✅ Admin dashboard with statistics
✅ Admin order management
✅ Admin product management (CRUD)
✅ Admin customer management
✅ Responsive design (mobile-first)
✅ Toast notifications
✅ Error handling and validation
✅ Password hashing and security

## Database Schema

### Tables
- `users` - User accounts and profiles
- `categories` - Product categories
- `products` - Product information
- `carts` - Shopping cart items
- `orders` - Customer orders
- `order_items` - Items in each order

## Styling

The project uses a custom CSS design with:
- Color scheme: Primary (#FF6B35), Secondary (#004E89)
- Responsive grid layout
- Smooth transitions and hover effects
- Mobile-first approach
- Professional and clean UI

## Error Handling

- Form validation on both frontend and backend
- Clear error messages displayed to users
- API error responses with descriptive messages
- Loading states during async operations

## Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Protected API endpoints
- Role-based access control
- CORS middleware enabled

## Future Enhancements

- Email notifications
- Real payment gateway integration
- Product reviews and ratings
- Wishlist functionality
- Advanced search with facets
- Order tracking with updates
- Inventory alerts
- Analytics and reporting
- Multi-language support
- Product recommendations

## Troubleshooting

### Database Connection Error
- Ensure MySQL is running
- Check DATABASE_URL in .env
- Verify database exists: `show databases;` in MySQL

### CORS Errors
- Check that both backend and frontend URLs are correct
- Ensure CORS middleware is enabled in FastAPI

### Token Expired
- Tokens expire in 7 days by default
- Use refresh token to get a new access token
- Re-login if needed

## License

This project is provided as-is for educational purposes.

## Support

For issues or questions, please refer to the documentation or contact support.
