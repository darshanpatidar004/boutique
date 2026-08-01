from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.all_models import Order, User
from app.schemas.all_schemas import OrderCreate, OrderOut
from app.auth.security import get_current_user, get_admin_user

router = APIRouter(prefix="/orders", tags=["Orders"])

@router.get("", response_model=List[OrderOut])
def get_orders(
    db: Session = Depends(get_db),
    user: Optional[User] = Depends(get_current_user)
):
    if user and user.role == "admin":
        return db.query(Order).order_by(Order.created_at.desc()).all()
    elif user:
        return db.query(Order).filter(Order.user_id == user.id).order_by(Order.created_at.desc()).all()
    return []

@router.post("", response_model=OrderOut)
def create_order(
    item: OrderCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    new_order = Order(**item.model_dump())
    db.add(new_order)
    db.commit()
    db.refresh(new_order)
    return new_order

@router.patch("/{order_id}/status", response_model=OrderOut)
def update_order_status(
    order_id: int,
    status: str,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    order.status = status
    db.commit()
    db.refresh(order)
    return order
