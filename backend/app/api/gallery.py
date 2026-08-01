from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.all_models import GalleryItem, User
from app.schemas.all_schemas import GalleryItemCreate, GalleryItemOut
from app.auth.security import get_admin_user

router = APIRouter(prefix="/gallery", tags=["Gallery"])

@router.get("", response_model=List[GalleryItemOut])
def get_gallery(category: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(GalleryItem)
    if category and category.lower() != "all":
        query = query.filter(GalleryItem.category.ilike(f"%{category}%"))
    return query.order_by(GalleryItem.created_at.desc()).all()

@router.post("", response_model=GalleryItemOut)
def create_gallery_item(
    item: GalleryItemCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    new_item = GalleryItem(**item.model_dump())
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item

@router.put("/{item_id}", response_model=GalleryItemOut)
def update_gallery_item(
    item_id: int,
    item: GalleryItemCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    db_item = db.query(GalleryItem).filter(GalleryItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    for key, val in item.model_dump().items():
        setattr(db_item, key, val)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.delete("/{item_id}")
def delete_gallery_item(
    item_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    db_item = db.query(GalleryItem).filter(GalleryItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Gallery item deleted successfully"}

@router.post("/{item_id}/like")
def like_gallery_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(GalleryItem).filter(GalleryItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    item.likes_count += 1
    db.commit()
    return {"likes_count": item.likes_count}
