from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.all_models import CustomRequest, User
from app.schemas.all_schemas import CustomRequestCreate, CustomRequestOut, CustomRequestUpdateStatus
from app.auth.security import get_current_user, get_admin_user

router = APIRouter(prefix="/custom-requests", tags=["Custom Requests"])

@router.post("", response_model=CustomRequestOut)
def create_custom_request(
    req: CustomRequestCreate,
    db: Session = Depends(get_db),
    user: Optional[User] = Depends(get_current_user)
):
    new_req = CustomRequest(
        user_id=user.id if user else None,
        customer_name=req.customer_name,
        phone=req.phone,
        email=req.email,
        category=req.category,
        occasion=req.occasion,
        budget_min=req.budget_min,
        budget_max=req.budget_max,
        description=req.description,
        reference_images=req.reference_images,
        reference_videos=req.reference_videos,
        pinterest_url=req.pinterest_url,
        instagram_url=req.instagram_url,
        measurements_json=req.measurements_json,
        delivery_date=req.delivery_date,
        status="Submitted"
    )
    db.add(new_req)
    db.commit()
    db.refresh(new_req)
    return new_req

@router.get("", response_model=List[CustomRequestOut])
def get_custom_requests(
    db: Session = Depends(get_db),
    user: Optional[User] = Depends(get_current_user)
):
    if user and user.role == "admin":
        return db.query(CustomRequest).order_by(CustomRequest.created_at.desc()).all()
    elif user:
        return db.query(CustomRequest).filter(
            (CustomRequest.user_id == user.id) | (CustomRequest.email == user.email)
        ).order_by(CustomRequest.created_at.desc()).all()
    return []

@router.get("/{request_id}", response_model=CustomRequestOut)
def get_custom_request(request_id: int, db: Session = Depends(get_db)):
    req = db.query(CustomRequest).filter(CustomRequest.id == request_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Custom request not found")
    return req

@router.patch("/{request_id}/status", response_model=CustomRequestOut)
def update_custom_request_status(
    request_id: int,
    status_update: CustomRequestUpdateStatus,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    req = db.query(CustomRequest).filter(CustomRequest.id == request_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Custom request not found")
    req.status = status_update.status
    db.commit()
    db.refresh(req)
    return req
