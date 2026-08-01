from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.all_models import Newsletter
from app.schemas.all_schemas import NewsletterCreate

router = APIRouter(prefix="/newsletter", tags=["Newsletter"])

@router.post("")
def subscribe_newsletter(item: NewsletterCreate, db: Session = Depends(get_db)):
    existing = db.query(Newsletter).filter(Newsletter.email == item.email).first()
    if existing:
        return {"message": "You are already subscribed to our luxury newsletter!"}
    
    sub = Newsletter(email=item.email)
    db.add(sub)
    db.commit()
    return {"message": "Successfully subscribed to Classy Missy Wardrobe updates!"}
