from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.all_models import ContactMessage, User
from app.schemas.all_schemas import ContactMessageCreate, ContactMessageOut
from app.auth.security import get_admin_user

router = APIRouter(prefix="/contact", tags=["Contact"])

@router.post("", response_model=ContactMessageOut)
def send_contact_message(item: ContactMessageCreate, db: Session = Depends(get_db)):
    msg = ContactMessage(**item.model_dump())
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return msg

@router.get("", response_model=List[ContactMessageOut])
def get_contact_messages(db: Session = Depends(get_db), admin: User = Depends(get_admin_user)):
    return db.query(ContactMessage).order_by(ContactMessage.created_at.desc()).all()
