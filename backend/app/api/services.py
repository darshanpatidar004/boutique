from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.all_models import ServiceItem, User
from app.schemas.all_schemas import ServiceItemCreate, ServiceItemOut
from app.auth.security import get_admin_user

router = APIRouter(prefix="/services", tags=["Services"])

@router.get("", response_model=List[ServiceItemOut])
def get_services(db: Session = Depends(get_db)):
    return db.query(ServiceItem).all()

@router.post("", response_model=ServiceItemOut)
def create_service(
    item: ServiceItemCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    new_item = ServiceItem(**item.model_dump())
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item

@router.put("/{item_id}", response_model=ServiceItemOut)
def update_service(
    item_id: int,
    item: ServiceItemCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    db_item = db.query(ServiceItem).filter(ServiceItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Service not found")
    for key, val in item.model_dump().items():
        setattr(db_item, key, val)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.delete("/{item_id}")
def delete_service(
    item_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    db_item = db.query(ServiceItem).filter(ServiceItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Service not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Service deleted successfully"}
