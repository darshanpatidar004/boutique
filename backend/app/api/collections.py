from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.all_models import CollectionItem, User
from app.schemas.all_schemas import CollectionItemCreate, CollectionItemOut
from app.auth.security import get_admin_user

router = APIRouter(prefix="/collections", tags=["Collections"])

@router.get("", response_model=List[CollectionItemOut])
def get_collections(
    category: Optional[str] = None,
    featured: Optional[bool] = None,
    db: Session = Depends(get_db)
):
    query = db.query(CollectionItem)
    if category and category.lower() != "all":
        query = query.filter(CollectionItem.category.ilike(f"%{category}%"))
    if featured is not None:
        query = query.filter(CollectionItem.is_featured == featured)
    return query.order_by(CollectionItem.created_at.desc()).all()

@router.get("/{item_id}", response_model=CollectionItemOut)
def get_collection_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(CollectionItem).filter(CollectionItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Collection item not found")
    return item

@router.post("", response_model=CollectionItemOut)
def create_collection_item(
    item: CollectionItemCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    new_item = CollectionItem(**item.model_dump())
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item

@router.put("/{item_id}", response_model=CollectionItemOut)
def update_collection_item(
    item_id: int,
    item: CollectionItemCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    db_item = db.query(CollectionItem).filter(CollectionItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    for key, val in item.model_dump().items():
        setattr(db_item, key, val)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.delete("/{item_id}")
def delete_collection_item(
    item_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    db_item = db.query(CollectionItem).filter(CollectionItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Collection item deleted successfully"}
