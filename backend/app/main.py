from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.routes import auth, products, cart, orders, users

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="SimpleShop Ecommerce API",
    description="A simple ecommerce platform API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(products.router)
app.include_router(cart.router)
app.include_router(orders.router)
app.include_router(users.router)


@app.get("/api/health")
async def health_check():
    return {"status": "ok", "message": "SimpleShop API is running"}


@app.get("/")
async def root():
    return {"message": "Welcome to SimpleShop Ecommerce API"}
