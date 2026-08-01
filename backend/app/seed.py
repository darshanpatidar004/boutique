from app.database import SessionLocal
from app.models.all_models import (
    User, CollectionItem, GalleryItem, Testimonial, CustomRequest, Order, Measurement,
    InstagramMedia, ServiceItem, FAQItem, SectionMedia
)
from app.auth.security import hash_password

DEFAULT_IMAGE = "/uploads/red_saree.png"

def seed_database():
    db = SessionLocal()
    try:
        # 1. Admin & Customer Users
        if not db.query(User).filter(User.email == "admin@classymissy.com").first():
            admin = User(
                name="Classy Missy Admin",
                email="admin@classymissy.com",
                phone="+91 9876543210",
                hashed_password=hash_password("admin123"),
                role="admin"
            )
            customer = User(
                name="Ananya Sharma",
                email="customer@example.com",
                phone="+91 9123456789",
                hashed_password=hash_password("customer123"),
                role="customer"
            )
            db.add_all([admin, customer])
            db.commit()

        # 2. Instagram Media (@classy_missy_wardrobe_)
        db.query(InstagramMedia).delete()
        db.commit()
        
        insta_posts = [
            InstagramMedia(
                handle="classy_missy_wardrobe_",
                media_type="image",
                media_url="/uploads/red_lehenga.png",
                caption="Behind the scenes at Classy Missy Wardrobe! Handcrafting crimson twirling bridal lehenga for our bride ✨ #classy_missy_wardrobe_",
                likes_count=1420,
                comments_count=89,
                permalink="https://instagram.com/classy_missy_wardrobe_"
            ),
            InstagramMedia(
                handle="classy_missy_wardrobe_",
                media_type="image",
                media_url="/uploads/black_indo_western.png",
                caption="Velvet crop top blouse & printed tiered skirt Indo-Western ensemble! Custom fitting showcase 💕 #classy_missy_wardrobe_",
                likes_count=2150,
                comments_count=142,
                permalink="https://instagram.com/classy_missy_wardrobe_"
            ),
            InstagramMedia(
                handle="classy_missy_wardrobe_",
                media_type="image",
                media_url="/uploads/offwhite_bridal_lehenga.png",
                caption="Ethereal multi-color embroidered bridal trousseau lehenga with dual dupattas! ✨ #classy_missy_wardrobe_",
                likes_count=1890,
                comments_count=96,
                permalink="https://instagram.com/classy_missy_wardrobe_"
            ),
            InstagramMedia(
                handle="classy_missy_wardrobe_",
                media_type="image",
                media_url="/uploads/navy_draped_gown.png",
                caption="Navy Blue velvet draped corset gown for cocktail reception evening! 📦 #classy_missy_wardrobe_",
                likes_count=1120,
                comments_count=54,
                permalink="https://instagram.com/classy_missy_wardrobe_"
            ),
            InstagramMedia(
                handle="classy_missy_wardrobe_",
                media_type="image",
                media_url="/uploads/kids_magenta_choli.png",
                caption="Little princess magenta pink chaniya choli with mirror-work halter blouse & pom-poms 🎀 #classy_missy_wardrobe_",
                likes_count=3200,
                comments_count=210,
                permalink="https://instagram.com/classy_missy_wardrobe_"
            ),
            InstagramMedia(
                handle="classy_missy_wardrobe_",
                media_type="image",
                media_url="/uploads/kids_krishna_dhoti.png",
                caption="Little prince traditional yellow silk dhoti set featuring gold zari border (@little_veera_526) 👑 #classy_missy_wardrobe_",
                likes_count=1670,
                comments_count=77,
                permalink="https://instagram.com/classy_missy_wardrobe_"
            ),
            InstagramMedia(
                handle="classy_missy_wardrobe_",
                media_type="image",
                media_url="/uploads/midnight_blue_twirl_gown.png",
                caption="Midnight blue twirling evening gown with silver full-sleeve embroidery 💫 #classy_missy_wardrobe_",
                likes_count=2450,
                comments_count=180,
                permalink="https://instagram.com/classy_missy_wardrobe_"
            ),
            InstagramMedia(
                handle="classy_missy_wardrobe_",
                media_type="image",
                media_url="/uploads/baby_pink_tulle_dress.png",
                caption="Custom baby girl pink tulle princess dress with 3D satin flowers & cotton lining 💕 #classy_missy_wardrobe_",
                likes_count=2890,
                comments_count=195,
                permalink="https://instagram.com/classy_missy_wardrobe_"
            ),
            InstagramMedia(
                handle="classy_missy_wardrobe_",
                media_type="image",
                media_url="/uploads/designer_brown_silk_saree.png",
                caption="Atelier diary: Chocolate brown handloom silk saree with pure zari embroidery ✨ #classy_missy_wardrobe_",
                likes_count=1980,
                comments_count=110,
                permalink="https://instagram.com/classy_missy_wardrobe_"
            )
        ]
        db.add_all(insta_posts)
        db.commit()

        # 3. Services
        db.query(ServiceItem).delete()
        db.commit()

        services = [
            ServiceItem(title="Customized Lehenga", category="Lehenga", description="Bridal, Sangeet & Reception lehengas tailored with custom kali and can-can flare.", icon_name="Crown", image_url="/uploads/red_lehenga.png"),
            ServiceItem(title="Customized Saree", category="Saree", description="Pre-stitched ready sarees, designer blouses, and handloom embroidered sarees.", icon_name="Gem", image_url="/uploads/red_saree.png"),
            ServiceItem(title="Designer Suits & Fusion", category="Suit", description="Anarkali, Sharara, Gharara & Straight cut suits with intricate zari embroidery.", icon_name="Sparkles", image_url="/uploads/offwhite_bridal_lehenga.png"),
            ServiceItem(title="Western Dresses & Gowns", category="Western", description="Corset gowns, slip dresses, cocktail wear & structured blazer dresses.", icon_name="Sparkle", image_url="/uploads/navy_draped_gown.png"),
            ServiceItem(title="Bridal & Reception Trousseau", category="Bridal", description="Complete royal wedding trousseau with bespoke hand embroidery and heavy work.", icon_name="Crown", image_url="/uploads/midnight_blue_twirl_gown.png"),
            ServiceItem(title="Kids Couture", category="Kids", description="Comfortable & hypoallergenic designer dresses for little princesses.", icon_name="Baby", image_url="/uploads/kids_magenta_choli.png"),
            ServiceItem(title="Indo-Western Party Wear", category="Party Wear", description="Contemporary draped saree & lehenga set featuring real mirror work.", icon_name="Layers", image_url="/uploads/black_indo_western.png"),
            ServiceItem(title="Designer Blouse Crafting", category="Saree", description="Bustiers, deep back cuts, boat necks, and heavily embroidered blouse pieces.", icon_name="Scissors", image_url="/uploads/designer_brown_silk_saree.png")
        ]
        db.add_all(services)
        db.commit()

        # 4. FAQs
        if db.query(FAQItem).count() == 0:
            faqs = [
                FAQItem(question="How does the custom outfit stitching process work?", answer="It is a simple 4-step process! 1) You upload inspiration photos/videos or Pinterest links. 2) Specify your occasion, budget, and design preferences. 3) Provide measurements or take virtual designer guidance. 4) Our boutique reviews your request, confirms fabric & pricing, stitches your outfit with precision, and ships it directly to your doorstep.", category="Process"),
                FAQItem(question="What is the estimated delivery time for custom outfits?", answer="Standard custom outfits take 7 to 14 business days. Heavy bridal lehengas or intricate handwork ensembles take 2 to 4 weeks depending on embroidery complexity. Express delivery options are available for urgent wedding dates.", category="Shipping"),
                FAQItem(question="How do I take accurate body measurements at home?", answer="You can use our interactive visual Measurement Guide located on the website or schedule a 10-minute video call consultation with our fashion designer. We also accept sending an existing perfectly fitting outfit to our boutique address for exact cloning.", category="Measurements"),
                FAQItem(question="What if the outfit needs alteration after delivery?", answer="We offer a 100% Fit Guarantee! Every outfit is crafted with 2 to 3 inches of extra interior margin for easy alter. If any adjustment is needed, we provide complimentary alteration support at our boutique.", category="Alteration"),
                FAQItem(question="Do you ship internationally outside India?", answer="Yes! We ship custom outfits worldwide including the USA, UK, Canada, Australia, UAE, Europe, and Singapore via reliable express couriers (DHL / FedEx) with full tracking support.", category="Shipping")
            ]
            db.add_all(faqs)
            db.commit()

        # 5. Collections Data
        db.query(CollectionItem).delete()
        db.commit()

        collections = [
            CollectionItem(
                title="Crimson Scalloped Organza Saree",
                category="Saree",
                image_url="/uploads/red_saree.png",
                description="Hand-embroidered crimson red saree with delicate gold zari lattice border and custom embroidered blouse.",
                fabric_details="Pure Organza Silk & Italian Crepe",
                work_type="Zardosi, Dabka & Scallop Cutwork",
                is_featured=True
            ),
            CollectionItem(
                title="Royal Crimson Twirling Flared Lehenga",
                category="Bridal",
                image_url="/uploads/red_lehenga.png",
                description="Twirling crimson lehenga set with matching embroidered handbag and lightweight dupattas.",
                fabric_details="Georgette & Italian Silk",
                work_type="Hand-cut Scallop & Resham Threadwork",
                is_featured=True
            ),
            CollectionItem(
                title="Velvet Crop Top Indo-Western Set",
                category="Party Wear",
                image_url="/uploads/black_indo_western.png",
                description="Black velvet crop top blouse paired with printed tiered organza skirt and embroidered dupatta.",
                fabric_details="Micro Velvet & Organza",
                work_type="Abla Mirror & Tiered Flare",
                is_featured=True
            ),
            CollectionItem(
                title="Ethereal Multi-Color Embroidered Lehenga",
                category="Bridal",
                image_url="/uploads/offwhite_bridal_lehenga.png",
                description="Off-white embroidered bridal lehenga with navy blue and pink dual dupattas.",
                fabric_details="Pure Silk & Net Tulle",
                work_type="Hand Embroidery & Gota Patti",
                is_featured=True
            ),
            CollectionItem(
                title="Navy Blue Velvet Draped Corset Gown",
                category="Western",
                image_url="/uploads/navy_draped_gown.png",
                description="Floor-length navy blue velvet gown featuring metallic silver shoulder drape.",
                fabric_details="Micro Velvet & Metallic Lame",
                work_type="Corset Structure & Draped Shoulder",
                is_featured=True
            ),
            CollectionItem(
                title="Magenta Pink Kids Chaniya Choli",
                category="Kids",
                image_url="/uploads/kids_magenta_choli.png",
                description="Custom festive magenta pink net skirt with mirror-work halter blouse and pom-pom accents.",
                fabric_details="Soft Tulle & Cotton Lining",
                work_type="Mirror Work & Pom-Pom Finish",
                is_featured=True
            ),
            CollectionItem(
                title="Little Prince Yellow Silk Dhoti Set",
                category="Kids",
                image_url="/uploads/kids_krishna_dhoti.png",
                description="Festive yellow silk dhoti with gold zari border tailored for baby prince celebrations.",
                fabric_details="100% Pure Silk & Cotton Lining",
                work_type="Gold Zari Weaving",
                is_featured=False
            ),
            CollectionItem(
                title="Midnight Blue Twirling Evening Gown",
                category="Western",
                image_url="/uploads/midnight_blue_twirl_gown.png",
                description="Royal midnight blue flared gown featuring full sleeves adorned with silver sequin embroidery.",
                fabric_details="French Net & Satin",
                work_type="Silver Sequin & Beadwork",
                is_featured=True
            ),
            CollectionItem(
                title="Baby Pink Tulle Princess Dress",
                category="Kids",
                image_url="/uploads/baby_pink_tulle_dress.png",
                description="Custom birthday tulle dress for baby girls featuring 3D satin flowers and hypoallergenic lining.",
                fabric_details="Soft Net & 100% Cotton",
                work_type="3D Satin Flowers & Tulle Layering",
                is_featured=False
            ),
            CollectionItem(
                title="Chocolate Brown Handloom Zari Saree",
                category="Saree",
                image_url="/uploads/designer_brown_silk_saree.png",
                description="Chocolate brown handloom silk saree with intricate floral zari embroidery on border.",
                fabric_details="Pure Handloom Silk",
                work_type="Zari Thread Weaving",
                is_featured=True
            )
        ]
        db.add_all(collections)
        db.commit()

        # 6. Gallery Items
        db.query(GalleryItem).delete()
        db.commit()

        gallery = [
            GalleryItem(
                title="Custom Red Reception Outfit for Bride",
                category="Bridal",
                image_url="/uploads/red_lehenga.png",
                likes_count=242,
                before_after=True,
                before_image_url="/uploads/red_saree.png"
            ),
            GalleryItem(
                title="Velvet Crop Top Indo-Western Transformation",
                category="Party Wear",
                image_url="/uploads/black_indo_western.png",
                likes_count=310,
                before_after=False
            ),
            GalleryItem(
                title="Navy Velvet Draped Gown fitting",
                category="Western",
                image_url="/uploads/navy_draped_gown.png",
                likes_count=185,
                before_after=False
            ),
            GalleryItem(
                title="Baby Princess Birthday Tulle Dress",
                category="Kids",
                image_url="/uploads/baby_pink_tulle_dress.png",
                likes_count=420,
                before_after=False
            ),
            GalleryItem(
                title="Little Prince Dhoti Celebration",
                category="Kids",
                image_url="/uploads/kids_krishna_dhoti.png",
                likes_count=510,
                before_after=False
            ),
            GalleryItem(
                title="Midnight Blue Twirling Reception Gown",
                category="Western",
                image_url="/uploads/midnight_blue_twirl_gown.png",
                likes_count=295,
                before_after=False
            )
        ]
        db.add_all(gallery)
        db.commit()

        # 7. Testimonials
        db.query(Testimonial).delete()
        db.commit()

        testimonials_list = [
            Testimonial(customer_name="Pooja Sharma", role_or_location="Mumbai", rating=5, review_text="Classy Missy Wardrobe made my bridal lehenga dream come true! I sent them a Pinterest photo and they stitched it exactly to my measurements.", outfit_type="Bridal Lehenga", image_url="/uploads/red_lehenga.png"),
            Testimonial(customer_name="Ritu Verma", role_or_location="Delhi", rating=5, review_text="Loved the velvet crop top & tiered skirt set! Fitting was 100% accurate without even visiting the boutique in person.", outfit_type="Indo-Western", image_url="/uploads/black_indo_western.png"),
            Testimonial(customer_name="Sneha Kapoor", role_or_location="Bangalore", rating=5, review_text="Bought the baby tulle princess dress for my daughter's 1st birthday. Super soft lining & amazing quality!", outfit_type="Kids Wear", image_url="/uploads/baby_pink_tulle_dress.png")
        ]
        db.add_all(testimonials_list)
        db.commit()

        # 8. Section Media (Hero Sections & Page Media)
        default_sections_list = [
            ("home_hero", "Exquisite Bespoke Couture & Ethnic Elegance", "Custom Made Outfits Designed to Perfection. Crafting dream lehengas, bridal sarees, cocktail gowns, and designer ensembles.", "Book Consultation", "#consultation", "/uploads/red_saree.png"),
            ("about_hero", "About Classy Missy Wardrobe", "Discover our story of timeless craftsmanship, luxury silhouettes, and bespoke couture made for your unforgettable moments.", None, None, "/uploads/designer_brown_silk_saree.png"),
            ("about_story_1", "Our Heritage & Craftsmanship", "Every seam is stitched with love, luxury, and attention to detail by master artisans.", None, None, "/uploads/designer_brown_silk_saree.png"),
            ("about_story_2", "Atelier & Fitting Experience", "Precision tailoring engineered to your exact body measurements for a flawless fit.", None, None, "/uploads/baby_pink_tulle_dress.png"),
            ("collections_hero", "Curated Luxury Collections", "Explore handcrafted bridal lehengas, silk sarees, and high-fashion evening gowns.", None, None, "/uploads/red_lehenga.png"),
            ("gallery_hero", "Boutique Showcase & Transformations", "See actual client creations, before & after transformations, and runway inspirations.", None, None, "/uploads/offwhite_bridal_lehenga.png"),
            ("services_hero", "Bespoke Fashion Services", "From bridal consultation to international shipping, experience seamless couture creation.", None, None, "/uploads/black_indo_western.png"),
            ("testimonials_hero", "Client Love & Testimonials", "Real stories from delighted brides and fashion enthusiasts across the globe.", None, None, "/uploads/midnight_blue_twirl_gown.png"),
            ("custom_design_hero", "Custom Outfit Builder", "Share your vision, photo inspirations, or sketches, and let our designers bring it to life.", None, None, "/uploads/navy_draped_gown.png"),
            ("faq_hero", "Frequently Asked Questions", "Everything you need to know about custom ordering, measurement guidance, and delivery.", None, None, "/uploads/red_saree.png"),
            ("contact_hero", "Get In Touch", "Visit our boutique, request a virtual appointment, or chat with our design specialists.", None, None, "/uploads/designer_brown_silk_saree.png"),
            ("instagram_hero", "@classy_missy_wardrobe_", "Follow us on Instagram for live boutique updates, behind-the-scenes, and client fitting reels.", None, None, "/uploads/red_lehenga.png"),
            ("concept_banner", "Bring Your Dream Outfit to Reality", "Upload photos from Pinterest or Instagram and order your tailored ensemble.", "Start Customizing", "/custom-design", "/uploads/offwhite_bridal_lehenga.png")
        ]

        for key, title, subtitle, btn_txt, btn_link, img_path in default_sections_list:
            sec = db.query(SectionMedia).filter(SectionMedia.section_key == key).first()
            if not sec:
                sec = SectionMedia(
                    section_key=key,
                    title=title,
                    subtitle=subtitle,
                    media_type="image",
                    media_url=img_path,
                    button_text=btn_txt,
                    button_link=btn_link
                )
                db.add(sec)
            else:
                sec.title = title
                sec.subtitle = subtitle
                sec.media_url = img_path
                sec.button_text = btn_txt
                sec.button_link = btn_link

        db.commit()

        print("All database tables seeded cleanly with identified photos!")
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
