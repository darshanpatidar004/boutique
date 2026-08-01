from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.all_models import Appointment, User
from app.schemas.all_schemas import AppointmentCreate, AppointmentOut
from app.auth.security import get_admin_user

router = APIRouter(prefix="/appointments", tags=["Appointments"])

@router.post("", response_model=AppointmentOut)
def create_appointment(item: AppointmentCreate, db: Session = Depends(get_db)):
    new_app = Appointment(**item.model_dump(), status="Confirmed")
    db.add(new_app)
    db.commit()
    db.refresh(new_app)
    return new_app

@router.get("", response_model=List[AppointmentOut])
def get_appointments(db: Session = Depends(get_db), admin: User = Depends(get_admin_user)):
    return db.query(Appointment).order_by(Appointment.created_at.desc()).all()
