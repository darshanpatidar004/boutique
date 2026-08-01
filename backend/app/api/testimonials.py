from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.all_models import Testimonial, User
from app.schemas.all_schemas import TestimonialCreate, TestimonialOut
from app.auth.security import get_admin_user

router = APIRouter(prefix="/testimonials", tags=["Testimonials"])

@router.get("", response_model=List[TestimonialOut])
def get_testimonials(db: Session = Depends(get_db)):
    return db.query(Testimonial).order_by(Testimonial.created_at.desc()).all()

@router.post("", response_model=TestimonialOut)
def create_testimonial(
    item: TestimonialCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    new_item = Testimonial(**item.model_dump())
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item

@router.put("/{item_id}", response_model=TestimonialOut)
def update_testimonial(
    item_id: int,
    item: TestimonialCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    db_item = db.query(Testimonial).filter(Testimonial.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    for key, val in item.model_dump().items():
        setattr(db_item, key, val)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.delete("/{item_id}")
def delete_testimonial(
    item_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    db_item = db.query(Testimonial).filter(Testimonial.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Testimonial deleted successfully"}
