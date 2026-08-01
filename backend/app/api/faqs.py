from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.all_models import FAQItem, User
from app.schemas.all_schemas import FAQItemCreate, FAQItemOut
from app.auth.security import get_admin_user

router = APIRouter(prefix="/faqs", tags=["FAQs"])

@router.get("", response_model=List[FAQItemOut])
def get_faqs(db: Session = Depends(get_db)):
    return db.query(FAQItem).all()

@router.post("", response_model=FAQItemOut)
def create_faq(
    item: FAQItemCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    new_item = FAQItem(**item.model_dump())
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item

@router.put("/{item_id}", response_model=FAQItemOut)
def update_faq(
    item_id: int,
    item: FAQItemCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    db_item = db.query(FAQItem).filter(FAQItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="FAQ not found")
    for key, val in item.model_dump().items():
        setattr(db_item, key, val)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.delete("/{item_id}")
def delete_faq(
    item_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    db_item = db.query(FAQItem).filter(FAQItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="FAQ not found")
    db.delete(db_item)
    db.commit()
    return {"message": "FAQ deleted successfully"}
