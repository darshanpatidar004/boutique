from sqlalchemy import Column, Integer, String, Text, Float, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(120), unique=True, index=True, nullable=False)
    phone = Column(String(20), nullable=True)
    hashed_password = Column(String(255), nullable=False)
    role = Column(String(20), default="customer") # "admin" or "customer"
    created_at = Column(DateTime, default=datetime.utcnow)

    custom_requests = relationship("CustomRequest", back_populates="user")
    orders = relationship("Order", back_populates="user")
    measurements = relationship("Measurement", back_populates="user", uselist=False)

class CustomRequest(Base):
    __tablename__ = "custom_requests"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    customer_name = Column(String(100), nullable=False)
    phone = Column(String(20), nullable=False)
    email = Column(String(120), nullable=False)
    category = Column(String(50), nullable=False)
    occasion = Column(String(50), nullable=False)
    budget_min = Column(Float, nullable=False)
    budget_max = Column(Float, nullable=False)
    description = Column(Text, nullable=True)
    reference_images = Column(Text, nullable=True)
    reference_videos = Column(Text, nullable=True)
    pinterest_url = Column(String(255), nullable=True)
    instagram_url = Column(String(255), nullable=True)
    measurements_json = Column(Text, nullable=True)
    delivery_date = Column(String(50), nullable=True)
    status = Column(String(50), default="Submitted")
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="custom_requests")

class CollectionItem(Base):
    __tablename__ = "collection_items"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(150), nullable=False)
    category = Column(String(50), nullable=False)
    image_url = Column(String(500), nullable=False)
    video_url = Column(String(500), nullable=True)
    description = Column(Text, nullable=True)
    fabric_details = Column(String(255), nullable=True)
    work_type = Column(String(150), nullable=True)
    is_featured = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class GalleryItem(Base):
    __tablename__ = "gallery_items"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(150), nullable=False)
    category = Column(String(50), nullable=False)
    image_url = Column(String(500), nullable=False)
    video_url = Column(String(500), nullable=True)
    likes_count = Column(Integer, default=12)
    before_after = Column(Boolean, default=False)
    before_image_url = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class InstagramMedia(Base):
    __tablename__ = "instagram_media"

    id = Column(Integer, primary_key=True, index=True)
    handle = Column(String(100), default="classy_missy_wardrobe_")
    media_type = Column(String(20), default="image") # "image" or "video"
    media_url = Column(String(500), nullable=False)
    video_url = Column(String(500), nullable=True)
    caption = Column(Text, nullable=True)
    likes_count = Column(Integer, default=120)
    comments_count = Column(Integer, default=14)
    permalink = Column(String(500), default="https://www.instagram.com/classy_missy_wardrobe_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==")
    created_at = Column(DateTime, default=datetime.utcnow)

class ServiceItem(Base):
    __tablename__ = "service_items"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(150), nullable=False)
    category = Column(String(50), nullable=False)
    description = Column(Text, nullable=False)
    icon_name = Column(String(50), default="Crown")
    image_url = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class FAQItem(Base):
    __tablename__ = "faq_items"

    id = Column(Integer, primary_key=True, index=True)
    question = Column(String(255), nullable=False)
    answer = Column(Text, nullable=False)
    category = Column(String(50), default="General")
    created_at = Column(DateTime, default=datetime.utcnow)

class Testimonial(Base):
    __tablename__ = "testimonials"

    id = Column(Integer, primary_key=True, index=True)
    customer_name = Column(String(100), nullable=False)
    role_or_location = Column(String(100), nullable=True)
    image_url = Column(String(500), nullable=True)
    rating = Column(Integer, default=5)
    review_text = Column(Text, nullable=False)
    outfit_type = Column(String(50), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    phone = Column(String(20), nullable=False)
    email = Column(String(120), nullable=False)
    preferred_date = Column(String(50), nullable=False)
    preferred_time = Column(String(50), nullable=False)
    message = Column(Text, nullable=True)
    status = Column(String(50), default="Confirmed")
    created_at = Column(DateTime, default=datetime.utcnow)

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    outfit_title = Column(String(150), nullable=False)
    amount = Column(Float, nullable=False)
    status = Column(String(50), default="Tailoring")
    tracking_steps = Column(Text, nullable=True)
    invoice_number = Column(String(50), nullable=True)
    estimated_delivery = Column(String(50), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="orders")

class Measurement(Base):
    __tablename__ = "measurements"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    bust = Column(Float, nullable=True)
    waist = Column(Float, nullable=True)
    hips = Column(Float, nullable=True)
    shoulder = Column(Float, nullable=True)
    sleeve_length = Column(Float, nullable=True)
    blouse_length = Column(Float, nullable=True)
    lehenga_length = Column(Float, nullable=True)
    notes = Column(Text, nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="measurements")

class Newsletter(Base):
    __tablename__ = "newsletters"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(120), unique=True, index=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class ContactMessage(Base):
    __tablename__ = "contact_messages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(120), nullable=False)
    phone = Column(String(20), nullable=True)
    subject = Column(String(200), nullable=True)
    message = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class SectionMedia(Base):
    __tablename__ = "section_media"

    id = Column(Integer, primary_key=True, index=True)
    section_key = Column(String(100), unique=True, index=True, nullable=False)
    title = Column(String(200), nullable=True)
    subtitle = Column(Text, nullable=True)
    media_type = Column(String(20), default="image") # "image" or "video"
    media_url = Column(String(500), nullable=False)
    secondary_media_url = Column(String(500), nullable=True)
    button_text = Column(String(100), nullable=True)
    button_link = Column(String(255), nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

