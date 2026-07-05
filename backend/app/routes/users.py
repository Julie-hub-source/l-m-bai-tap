from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, Order
from app.schemas import UserResponseAdmin
from app.auth import get_current_admin_user
from sqlalchemy import func

router = APIRouter(prefix="/api/users", tags=["users"])


@router.get("", response_model=list[UserResponseAdmin])
async def list_users(
    skip: int = Query(0),
    limit: int = Query(50),
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    users = db.query(User).offset(skip).limit(limit).all()
    return users


@router.get("/{user_id}", response_model=UserResponseAdmin)
async def get_user(
    user_id: int,
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    return user


@router.get("/admin/dashboard/stats")
async def get_dashboard_stats(
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    total_orders = db.query(func.count(Order.id)).scalar()
    total_revenue = db.query(func.sum(Order.total_price)).filter(Order.status != "cancelled").scalar() or 0
    total_customers = db.query(func.count(User.id)).filter(User.role == "customer").scalar()

    top_products = db.query(
        func.count('product_id'),
        func.sum('quantity')
    ).group_by('product_id').order_by(func.count('product_id').desc()).limit(5).all()

    return {
        "total_orders": total_orders,
        "total_revenue": float(total_revenue),
        "total_customers": total_customers,
        "pending_orders": db.query(func.count(Order.id)).filter(Order.status == "pending").scalar()
    }
