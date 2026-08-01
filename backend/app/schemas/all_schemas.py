from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional, List
from datetime import datetime

# --- User Schemas ---
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    password: str
    role: Optional[str] = "customer"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    phone: Optional[str] = None
    role: str
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut

# --- Custom Request Schemas ---
class CustomRequestCreate(BaseModel):
    customer_name: str
    phone: str
    email: EmailStr
    category: str
    occasion: str
    budget_min: float
    budget_max: float
    description: Optional[str] = None
    reference_images: Optional[str] = None
    reference_videos: Optional[str] = None
    pinterest_url: Optional[str] = None
    instagram_url: Optional[str] = None
    measurements_json: Optional[str] = None
    delivery_date: Optional[str] = None

class CustomRequestUpdateStatus(BaseModel):
    status: str

class CustomRequestOut(CustomRequestCreate):
    id: int
    user_id: Optional[int] = None
    status: str
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# --- Collection Schemas ---
class CollectionItemCreate(BaseModel):
    title: str
    category: str
    image_url: str
    video_url: Optional[str] = None
    description: Optional[str] = None
    fabric_details: Optional[str] = None
    work_type: Optional[str] = None
    is_featured: bool = False

class CollectionItemOut(CollectionItemCreate):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# --- Gallery Schemas ---
class GalleryItemCreate(BaseModel):
    title: str
    category: str
    image_url: str
    video_url: Optional[str] = None
    before_after: bool = False
    before_image_url: Optional[str] = None

class GalleryItemOut(GalleryItemCreate):
    id: int
    likes_count: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# --- Instagram Media Schemas ---
class InstagramMediaCreate(BaseModel):
    handle: str = "classy_missy_wardrobe_"
    media_type: str = "image"
    media_url: str
    video_url: Optional[str] = None
    caption: Optional[str] = None
    likes_count: int = 120
    comments_count: int = 14
    permalink: Optional[str] = "https://www.instagram.com/classy_missy_wardrobe_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="

class InstagramMediaOut(InstagramMediaCreate):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# --- Service Item Schemas ---
class ServiceItemCreate(BaseModel):
    title: str
    category: str
    description: str
    icon_name: str = "Crown"
    image_url: Optional[str] = None

class ServiceItemOut(ServiceItemCreate):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# --- FAQ Item Schemas ---
class FAQItemCreate(BaseModel):
    question: str
    answer: str
    category: str = "General"

class FAQItemOut(FAQItemCreate):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# --- Testimonial Schemas ---
class TestimonialCreate(BaseModel):
    customer_name: str
    role_or_location: Optional[str] = None
    image_url: Optional[str] = None
    rating: int = 5
    review_text: str
    outfit_type: Optional[str] = None

class TestimonialOut(TestimonialCreate):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# --- Appointment Schemas ---
class AppointmentCreate(BaseModel):
    name: str
    phone: str
    email: EmailStr
    preferred_date: str
    preferred_time: str
    message: Optional[str] = None

class AppointmentOut(AppointmentCreate):
    id: int
    status: str
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# --- Order Schemas ---
class OrderCreate(BaseModel):
    user_id: Optional[int] = None
    outfit_title: str
    amount: float
    status: Optional[str] = "Tailoring"
    tracking_steps: Optional[str] = None
    invoice_number: Optional[str] = None
    estimated_delivery: Optional[str] = None

class OrderOut(OrderCreate):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# --- Measurement Schemas ---
class MeasurementCreate(BaseModel):
    bust: Optional[float] = None
    waist: Optional[float] = None
    hips: Optional[float] = None
    shoulder: Optional[float] = None
    sleeve_length: Optional[float] = None
    blouse_length: Optional[float] = None
    lehenga_length: Optional[float] = None
    notes: Optional[str] = None

class MeasurementOut(MeasurementCreate):
    id: int
    user_id: int
    updated_at: datetime
    model_config = ConfigDict(from_attributes=True)

class NewsletterCreate(BaseModel):
    email: EmailStr

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    subject: Optional[str] = None
    message: str

class ContactMessageOut(ContactMessageCreate):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# --- Section Media / Hero Section Schemas ---
class SectionMediaCreate(BaseModel):
    section_key: str
    title: Optional[str] = None
    subtitle: Optional[str] = None
    media_type: str = "image"
    media_url: str
    secondary_media_url: Optional[str] = None
    button_text: Optional[str] = None
    button_link: Optional[str] = None

class SectionMediaOut(SectionMediaCreate):
    id: int
    updated_at: datetime
    model_config = ConfigDict(from_attributes=True)

