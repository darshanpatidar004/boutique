from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.all_models import InstagramMedia, User
from app.schemas.all_schemas import InstagramMediaCreate, InstagramMediaOut
from app.auth.security import get_admin_user
from app.fetch_instagram import fetch_and_sync_instagram

router = APIRouter(prefix="/instagram", tags=["Instagram Feed"])

@router.get("", response_model=List[InstagramMediaOut])
def get_instagram_posts(db: Session = Depends(get_db)):
    return db.query(InstagramMedia).order_by(InstagramMedia.created_at.desc()).all()

@router.post("/sync")
def sync_instagram_data(admin: User = Depends(get_admin_user)):
    count = fetch_and_sync_instagram()
    return {"message": f"Successfully fetched and synced {count} Instagram posts & videos!", "count": count}

@router.post("", response_model=InstagramMediaOut)
def create_instagram_post(
    item: InstagramMediaCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    new_item = InstagramMedia(**item.model_dump())
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item

@router.put("/{item_id}", response_model=InstagramMediaOut)
def update_instagram_post(
    item_id: int,
    item: InstagramMediaCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    db_item = db.query(InstagramMedia).filter(InstagramMedia.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    for key, val in item.model_dump().items():
        setattr(db_item, key, val)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.delete("/{item_id}")
def delete_instagram_post(
    item_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    db_item = db.query(InstagramMedia).filter(InstagramMedia.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Post deleted successfully"}
