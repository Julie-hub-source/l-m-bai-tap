from decimal import Decimal
from app.database import SessionLocal, engine, Base
from app.models import Category, Product, User
from app.auth import hash_password

Base.metadata.create_all(bind=engine)

db = SessionLocal()

try:
    categories_data = [
        {"name": "Electronics", "description": "Electronic devices and gadgets"},
        {"name": "Fashion", "description": "Clothing and accessories"},
        {"name": "Food", "description": "Food and beverages"},
        {"name": "Books", "description": "Books and literature"},
    ]

    categories = []
    for cat_data in categories_data:
        existing = db.query(Category).filter(Category.name == cat_data["name"]).first()
        if not existing:
            cat = Category(**cat_data)
            db.add(cat)
            db.flush()
            categories.append(cat)
        else:
            categories.append(existing)

    products_data = [
        {
            "name": "Laptop Pro 15",
            "description": "High-performance laptop with 16GB RAM and 512GB SSD",
            "price": Decimal("1299.99"),
            "stock": 15,
            "category_id": 1,
            "image_url": "https://via.placeholder.com/300?text=Laptop"
        },
        {
            "name": "Wireless Headphones",
            "description": "Premium noise-cancelling wireless headphones",
            "price": Decimal("199.99"),
            "stock": 30,
            "category_id": 1,
            "image_url": "https://via.placeholder.com/300?text=Headphones"
        },
        {
            "name": "Smart Watch",
            "description": "Fitness tracking smartwatch with heart rate monitor",
            "price": Decimal("299.99"),
            "stock": 25,
            "category_id": 1,
            "image_url": "https://via.placeholder.com/300?text=Watch"
        },
        {
            "name": "Designer Jeans",
            "description": "Premium denim jeans in classic blue",
            "price": Decimal("89.99"),
            "stock": 50,
            "category_id": 2,
            "image_url": "https://via.placeholder.com/300?text=Jeans"
        },
        {
            "name": "Cotton T-Shirt",
            "description": "Comfortable 100% cotton t-shirt",
            "price": Decimal("29.99"),
            "stock": 100,
            "category_id": 2,
            "image_url": "https://via.placeholder.com/300?text=TShirt"
        },
        {
            "name": "Leather Jacket",
            "description": "Stylish leather jacket for all seasons",
            "price": Decimal("199.99"),
            "stock": 20,
            "category_id": 2,
            "image_url": "https://via.placeholder.com/300?text=Jacket"
        },
        {
            "name": "Organic Coffee Beans",
            "description": "Premium arabica coffee beans, 500g",
            "price": Decimal("24.99"),
            "stock": 80,
            "category_id": 3,
            "image_url": "https://via.placeholder.com/300?text=Coffee"
        },
        {
            "name": "Green Tea",
            "description": "Premium green tea, 50 tea bags",
            "price": Decimal("14.99"),
            "stock": 60,
            "category_id": 3,
            "image_url": "https://via.placeholder.com/300?text=Tea"
        },
        {
            "name": "Dark Chocolate",
            "description": "72% dark chocolate bar, 100g",
            "price": Decimal("9.99"),
            "stock": 150,
            "category_id": 3,
            "image_url": "https://via.placeholder.com/300?text=Chocolate"
        },
        {
            "name": "Python Guide",
            "description": "Complete guide to Python programming",
            "price": Decimal("49.99"),
            "stock": 40,
            "category_id": 4,
            "image_url": "https://via.placeholder.com/300?text=Python"
        },
        {
            "name": "Web Development Mastery",
            "description": "Learn full-stack web development",
            "price": Decimal("59.99"),
            "stock": 35,
            "category_id": 4,
            "image_url": "https://via.placeholder.com/300?text=WebDev"
        },
        {
            "name": "Data Science Handbook",
            "description": "Comprehensive data science reference book",
            "price": Decimal("79.99"),
            "stock": 25,
            "category_id": 4,
            "image_url": "https://via.placeholder.com/300?text=DataScience"
        },
    ]

    for prod_data in products_data:
        existing = db.query(Product).filter(Product.name == prod_data["name"]).first()
        if not existing:
            product = Product(**prod_data)
            db.add(product)

    admin_user = db.query(User).filter(User.email == "admin@simpleshop.com").first()
    if not admin_user:
        admin = User(
            email="admin@simpleshop.com",
            password_hash=hash_password("Admin@123"),
            name="Admin User",
            phone="1234567890",
            address="123 Admin Street, City",
            role="admin",
            is_active=True
        )
        db.add(admin)

    customer_user = db.query(User).filter(User.email == "customer@simpleshop.com").first()
    if not customer_user:
        customer = User(
            email="customer@simpleshop.com",
            password_hash=hash_password("Customer@123"),
            name="John Doe",
            phone="9876543210",
            address="456 Customer Ave, Town",
            role="customer",
            is_active=True
        )
        db.add(customer)

    db.commit()
    print("Database seeded successfully!")

except Exception as e:
    db.rollback()
    print(f"Error seeding database: {e}")

finally:
    db.close()
