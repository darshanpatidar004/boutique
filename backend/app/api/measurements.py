from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Optional
from app.database import get_db
from app.models.all_models import Measurement, User
from app.schemas.all_schemas import MeasurementCreate, MeasurementOut
from app.auth.security import get_required_current_user

router = APIRouter(prefix="/measurements", tags=["Measurements"])

@router.get("/my", response_model=Optional[MeasurementOut])
def get_my_measurement(
    db: Session = Depends(get_db),
    user: User = Depends(get_required_current_user)
):
    m = db.query(Measurement).filter(Measurement.user_id == user.id).first()
    return m

@router.post("", response_model=MeasurementOut)
def save_measurement(
    item: MeasurementCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_required_current_user)
):
    m = db.query(Measurement).filter(Measurement.user_id == user.id).first()
    if m:
        for key, val in item.model_dump(exclude_unset=True).items():
            setattr(m, key, val)
    else:
        m = Measurement(user_id=user.id, **item.model_dump())
        db.add(m)
    db.commit()
    db.refresh(m)
    return m
