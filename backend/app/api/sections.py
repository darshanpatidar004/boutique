from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime

from app.database import get_db
from app.models.all_models import SectionMedia, User
from app.schemas.all_schemas import SectionMediaCreate, SectionMediaOut
from app.auth.security import get_current_user

router = APIRouter(prefix="/sections", tags=["Section Media & Hero Sections"])

DEFAULT_IMAGE = "/uploads/saree.png"

DEFAULT_SECTIONS = {
    "home_hero": {
        "section_key": "home_hero",
        "title": "Exquisite Bespoke Couture & Ethnic Elegance",
        "subtitle": "Custom Made Outfits Designed to Perfection. Crafting dream lehengas, bridal sarees, cocktail gowns, and designer ensembles.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE,
        "button_text": "Book Consultation",
        "button_link": "#consultation"
    },
    "about_hero": {
        "section_key": "about_hero",
        "title": "About Classy Missy Wardrobe",
        "subtitle": "Discover our story of timeless craftsmanship, luxury silhouettes, and bespoke couture made for your unforgettable moments.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE
    },
    "about_story_1": {
        "section_key": "about_story_1",
        "title": "Our Heritage & Craftsmanship",
        "subtitle": "Every seam is stitched with love, luxury, and attention to detail by master artisans.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE
    },
    "about_story_2": {
        "section_key": "about_story_2",
        "title": "Atelier & Fitting Experience",
        "subtitle": "Precision tailoring engineered to your exact body measurements for a flawless red-carpet fit.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE
    },
    "collections_hero": {
        "section_key": "collections_hero",
        "title": "Curated Luxury Collections",
        "subtitle": "Explore handcrafted bridal lehengas, silk sarees, and high-fashion evening gowns.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE
    },
    "gallery_hero": {
        "section_key": "gallery_hero",
        "title": "Boutique Showcase & Transformations",
        "subtitle": "See actual client creations, before & after transformations, and runway inspirations.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE
    },
    "services_hero": {
        "section_key": "services_hero",
        "title": "Bespoke Fashion Services",
        "subtitle": "From bridal consultation to international shipping, experience seamless couture creation.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE
    },
    "testimonials_hero": {
        "section_key": "testimonials_hero",
        "title": "Client Love & Testimonials",
        "subtitle": "Real stories from delighted brides and fashion enthusiasts across the globe.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE
    },
    "custom_design_hero": {
        "section_key": "custom_design_hero",
        "title": "Custom Outfit Builder",
        "subtitle": "Share your vision, photo inspirations, or sketches, and let our designers bring it to life.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE
    },
    "faq_hero": {
        "section_key": "faq_hero",
        "title": "Frequently Asked Questions",
        "subtitle": "Everything you need to know about custom ordering, measurement guidance, and delivery.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE
    },
    "contact_hero": {
        "section_key": "contact_hero",
        "title": "Get In Touch",
        "subtitle": "Visit our boutique, request a virtual appointment, or chat with our design specialists.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE
    },
    "instagram_hero": {
        "section_key": "instagram_hero",
        "title": "@classy_missy_wardrobe_",
        "subtitle": "Follow us on Instagram for live boutique updates, behind-the-scenes, and client fitting reels.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE
    },
    "concept_banner": {
        "section_key": "concept_banner",
        "title": "Bring Your Dream Outfit to Reality",
        "subtitle": "Upload photos from Pinterest or Instagram and order your tailored ensemble.",
        "media_type": "image",
        "media_url": DEFAULT_IMAGE,
        "button_text": "Start Customizing",
        "button_link": "/custom-design"
    }
}

@router.get("", response_model=List[SectionMediaOut])
def get_all_sections(db: Session = Depends(get_db)):
    sections = db.query(SectionMedia).all()
    
    # Ensure default sections exist in response if not yet saved in DB
    existing_keys = {s.section_key for s in sections}
    result = list(sections)
    
    for key, default_data in DEFAULT_SECTIONS.items():
        if key not in existing_keys:
            sec = SectionMedia(
                id=0,
                section_key=key,
                title=default_data.get("title"),
                subtitle=default_data.get("subtitle"),
                media_type=default_data.get("media_type", "image"),
                media_url=default_data.get("media_url", DEFAULT_IMAGE),
                button_text=default_data.get("button_text"),
                button_link=default_data.get("button_link"),
                updated_at=datetime.utcnow()
            )
            result.append(sec)
            
    return result

@router.get("/{section_key}", response_model=SectionMediaOut)
def get_section(section_key: str, db: Session = Depends(get_db)):
    section = db.query(SectionMedia).filter(SectionMedia.section_key == section_key).first()
    if section:
        return section
    
    if section_key in DEFAULT_SECTIONS:
        default_data = DEFAULT_SECTIONS[section_key]
        return SectionMedia(
            id=0,
            section_key=section_key,
            title=default_data.get("title"),
            subtitle=default_data.get("subtitle"),
            media_type=default_data.get("media_type", "image"),
            media_url=default_data.get("media_url", DEFAULT_IMAGE),
            button_text=default_data.get("button_text"),
            button_link=default_data.get("button_link"),
            updated_at=datetime.utcnow()
        )
    
    # Fallback response for unknown key
    return SectionMedia(
        id=0,
        section_key=section_key,
        title="",
        subtitle="",
        media_type="image",
        media_url=DEFAULT_IMAGE,
        updated_at=datetime.utcnow()
    )

@router.post("", response_model=SectionMediaOut)
def create_or_update_section(
    item: SectionMediaCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin privileges required")
    
    section = db.query(SectionMedia).filter(SectionMedia.section_key == item.section_key).first()
    if section:
        section.title = item.title
        section.subtitle = item.subtitle
        section.media_type = item.media_type
        section.media_url = item.media_url
        section.secondary_media_url = item.secondary_media_url
        section.button_text = item.button_text
        section.button_link = item.button_link
        section.updated_at = datetime.utcnow()
    else:
        section = SectionMedia(
            section_key=item.section_key,
            title=item.title,
            subtitle=item.subtitle,
            media_type=item.media_type,
            media_url=item.media_url,
            secondary_media_url=item.secondary_media_url,
            button_text=item.button_text,
            button_link=item.button_link,
            updated_at=datetime.utcnow()
        )
        db.add(section)
        
    db.commit()
    db.refresh(section)
    return section
