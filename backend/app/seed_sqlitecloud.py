import sqlitecloud
from app.auth.security import hash_password

SQLITE_CLOUD_URL = "sqlitecloud://cxqadpsedz.g1.sqlite.cloud:8860/boutique_db?apikey=NaoarKI2VH4EyiM8UabVamyz4w3BGLnBGUb8dgLL0wU"

def seed_sqlitecloud():
    print("Connecting to SQLite Cloud database...")
    conn = sqlitecloud.connect(SQLITE_CLOUD_URL)
    cursor = conn.cursor()

    # 1. Admin & Customer Users
    cursor.execute("SELECT COUNT(*) FROM users WHERE email = 'admin@classymissy.com';")
    if cursor.fetchone()[0] == 0:
        admin_pass = hash_password("admin123")
        customer_pass = hash_password("customer123")
        cursor.execute(
            "INSERT INTO users (name, email, phone, hashed_password, role) VALUES (?, ?, ?, ?, ?);",
            ("Classy Missy Admin", "admin@classymissy.com", "+91 9876543210", admin_pass, "admin")
        )
        cursor.execute(
            "INSERT INTO users (name, email, phone, hashed_password, role) VALUES (?, ?, ?, ?, ?);",
            ("Ananya Sharma", "customer@example.com", "+91 9123456789", customer_pass, "customer")
        )
        print("Users seeded.")

    # 2. Instagram Media
    cursor.execute("DELETE FROM instagram_media;")
    insta_posts = [
        ("classy_missy_wardrobe_", "image", "/uploads/red_lehenga.png", "Behind the scenes at Classy Missy Wardrobe! Handcrafting crimson twirling bridal lehenga for our bride ✨ #classy_missy_wardrobe_", 1420, 89, "https://instagram.com/classy_missy_wardrobe_"),
        ("classy_missy_wardrobe_", "image", "/uploads/black_indo_western.png", "Velvet crop top blouse & printed tiered skirt Indo-Western ensemble! Custom fitting showcase 💕 #classy_missy_wardrobe_", 2150, 142, "https://instagram.com/classy_missy_wardrobe_"),
        ("classy_missy_wardrobe_", "image", "/uploads/offwhite_bridal_lehenga.png", "Ethereal multi-color embroidered bridal trousseau lehenga with dual dupattas! ✨ #classy_missy_wardrobe_", 1890, 96, "https://instagram.com/classy_missy_wardrobe_"),
        ("classy_missy_wardrobe_", "image", "/uploads/navy_draped_gown.png", "Navy Blue velvet draped corset gown for cocktail reception evening! 📦 #classy_missy_wardrobe_", 1120, 54, "https://instagram.com/classy_missy_wardrobe_"),
        ("classy_missy_wardrobe_", "image", "/uploads/kids_magenta_choli.png", "Little princess magenta pink chaniya choli with mirror-work halter blouse & pom-poms 🎀 #classy_missy_wardrobe_", 3200, 210, "https://instagram.com/classy_missy_wardrobe_"),
        ("classy_missy_wardrobe_", "image", "/uploads/kids_krishna_dhoti.png", "Little prince traditional yellow silk dhoti set featuring gold zari border (@little_veera_526) 👑 #classy_missy_wardrobe_", 1670, 77, "https://instagram.com/classy_missy_wardrobe_"),
        ("classy_missy_wardrobe_", "image", "/uploads/midnight_blue_twirl_gown.png", "Midnight blue twirling evening gown with silver full-sleeve embroidery 💫 #classy_missy_wardrobe_", 2450, 180, "https://instagram.com/classy_missy_wardrobe_"),
        ("classy_missy_wardrobe_", "image", "/uploads/baby_pink_tulle_dress.png", "Custom baby girl pink tulle princess dress with 3D satin flowers & cotton lining 💕 #classy_missy_wardrobe_", 2890, 195, "https://instagram.com/classy_missy_wardrobe_"),
        ("classy_missy_wardrobe_", "image", "/uploads/designer_brown_silk_saree.png", "Atelier diary: Chocolate brown handloom silk saree with pure zari embroidery ✨ #classy_missy_wardrobe_", 1980, 110, "https://instagram.com/classy_missy_wardrobe_")
    ]
    for handle, mtype, murl, cap, likes, comments, link in insta_posts:
        cursor.execute(
            "INSERT INTO instagram_media (handle, media_type, media_url, caption, likes_count, comments_count, permalink) VALUES (?, ?, ?, ?, ?, ?, ?);",
            (handle, mtype, murl, cap, likes, comments, link)
        )
    print("Instagram media seeded.")

    # 3. Services
    cursor.execute("DELETE FROM service_items;")
    services = [
        ("Customized Lehenga", "Lehenga", "Bridal, Sangeet & Reception lehengas tailored with custom kali and can-can flare.", "Crown", "/uploads/red_lehenga.png"),
        ("Customized Saree", "Saree", "Pre-stitched ready sarees, designer blouses, and handloom embroidered sarees.", "Gem", "/uploads/red_saree.png"),
        ("Designer Suits & Fusion", "Suit", "Anarkali, Sharara, Gharara & Straight cut suits with intricate zari embroidery.", "Sparkles", "/uploads/offwhite_bridal_lehenga.png"),
        ("Western Dresses & Gowns", "Western", "Corset gowns, slip dresses, cocktail wear & structured blazer dresses.", "Sparkle", "/uploads/navy_draped_gown.png"),
        ("Bridal & Reception Trousseau", "Bridal", "Complete royal wedding trousseau with bespoke hand embroidery and heavy work.", "Crown", "/uploads/midnight_blue_twirl_gown.png"),
        ("Kids Couture", "Kids", "Comfortable & hypoallergenic designer dresses for little princesses.", "Baby", "/uploads/kids_magenta_choli.png"),
        ("Indo-Western Party Wear", "Party Wear", "Contemporary draped saree & lehenga set featuring real mirror work.", "Layers", "/uploads/black_indo_western.png"),
        ("Designer Blouse Crafting", "Saree", "Bustiers, deep back cuts, boat necks, and heavily embroidered blouse pieces.", "Scissors", "/uploads/designer_brown_silk_saree.png")
    ]
    for title, cat, desc, icon, img in services:
        cursor.execute(
            "INSERT INTO service_items (title, category, description, icon_name, image_url) VALUES (?, ?, ?, ?, ?);",
            (title, cat, desc, icon, img)
        )
    print("Services seeded.")

    # 4. Collections
    cursor.execute("DELETE FROM collection_items;")
    collections = [
        ("Crimson Scalloped Organza Saree", "Saree", "/uploads/red_saree.png", "Hand-embroidered crimson red saree with delicate gold zari lattice border and custom embroidered blouse.", "Pure Organza Silk & Italian Crepe", "Zardosi, Dabka & Scallop Cutwork", 1),
        ("Royal Crimson Twirling Flared Lehenga", "Bridal", "/uploads/red_lehenga.png", "Twirling crimson lehenga set with matching embroidered handbag and lightweight dupattas.", "Georgette & Italian Silk", "Hand-cut Scallop & Resham Threadwork", 1),
        ("Velvet Crop Top Indo-Western Set", "Party Wear", "/uploads/black_indo_western.png", "Black velvet crop top blouse paired with printed tiered organza skirt and embroidered dupatta.", "Micro Velvet & Organza", "Abla Mirror & Tiered Flare", 1),
        ("Ethereal Multi-Color Embroidered Lehenga", "Bridal", "/uploads/offwhite_bridal_lehenga.png", "Off-white embroidered bridal lehenga with navy blue and pink dual dupattas.", "Pure Silk & Net Tulle", "Hand Embroidery & Gota Patti", 1),
        ("Navy Blue Velvet Draped Corset Gown", "Western", "/uploads/navy_draped_gown.png", "Floor-length navy blue velvet gown featuring metallic silver shoulder drape.", "Micro Velvet & Metallic Lame", "Corset Structure & Draped Shoulder", 1),
        ("Magenta Pink Kids Chaniya Choli", "Kids", "/uploads/kids_magenta_choli.png", "Custom festive magenta pink net skirt with mirror-work halter blouse and pom-pom accents.", "Soft Tulle & Cotton Lining", "Mirror Work & Pom-Pom Finish", 1),
        ("Little Prince Yellow Silk Dhoti Set", "Kids", "/uploads/kids_krishna_dhoti.png", "Festive yellow silk dhoti with gold zari border tailored for baby prince celebrations.", "100% Pure Silk & Cotton Lining", "Gold Zari Weaving", 0),
        ("Midnight Blue Twirling Evening Gown", "Western", "/uploads/midnight_blue_twirl_gown.png", "Royal midnight blue flared gown featuring full sleeves adorned with silver sequin embroidery.", "French Net & Satin", "Silver Sequin & Beadwork", 1),
        ("Baby Pink Tulle Princess Dress", "Kids", "/uploads/baby_pink_tulle_dress.png", "Custom birthday tulle dress for baby girls featuring 3D satin flowers and hypoallergenic lining.", "Soft Net & 100% Cotton", "3D Satin Flowers & Tulle Layering", 0),
        ("Chocolate Brown Handloom Zari Saree", "Saree", "/uploads/designer_brown_silk_saree.png", "Chocolate brown handloom silk saree with intricate floral zari embroidery on border.", "Pure Handloom Silk", "Zari Thread Weaving", 1)
    ]
    for title, cat, img, desc, fab, work, feat in collections:
        cursor.execute(
            "INSERT INTO collection_items (title, category, image_url, description, fabric_details, work_type, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?);",
            (title, cat, img, desc, fab, work, feat)
        )
    print("Collections seeded.")

    # 5. Gallery Items
    cursor.execute("DELETE FROM gallery_items;")
    gallery = [
        ("Custom Red Reception Outfit for Bride", "Bridal", "/uploads/red_lehenga.png", 242, 1, "/uploads/red_saree.png"),
        ("Velvet Crop Top Indo-Western Transformation", "Party Wear", "/uploads/black_indo_western.png", 310, 0, None),
        ("Navy Velvet Draped Gown fitting", "Western", "/uploads/navy_draped_gown.png", 185, 0, None),
        ("Baby Princess Birthday Tulle Dress", "Kids", "/uploads/baby_pink_tulle_dress.png", 420, 0, None),
        ("Little Prince Dhoti Celebration", "Kids", "/uploads/kids_krishna_dhoti.png", 510, 0, None),
        ("Midnight Blue Twirling Reception Gown", "Western", "/uploads/midnight_blue_twirl_gown.png", 295, 0, None)
    ]
    for title, cat, img, likes, ba, bimg in gallery:
        cursor.execute(
            "INSERT INTO gallery_items (title, category, image_url, likes_count, before_after, before_image_url) VALUES (?, ?, ?, ?, ?, ?);",
            (title, cat, img, likes, ba, bimg)
        )
    print("Gallery seeded.")

    # 6. Testimonials & Section Media
    cursor.execute("DELETE FROM testimonials;")
    testimonials_list = [
        ("Pooja Sharma", "Mumbai", "/uploads/red_lehenga.png", 5, "Classy Missy Wardrobe made my bridal lehenga dream come true! I sent them a Pinterest photo and they stitched it exactly to my measurements.", "Bridal Lehenga"),
        ("Ritu Verma", "Delhi", "/uploads/black_indo_western.png", 5, "Loved the velvet crop top & tiered skirt set! Fitting was 100% accurate without even visiting the boutique in person.", "Indo-Western"),
        ("Sneha Kapoor", "Bangalore", "/uploads/baby_pink_tulle_dress.png", 5, "Bought the baby tulle princess dress for my daughter's 1st birthday. Super soft lining & amazing quality!", "Kids Wear")
    ]
    for cname, loc, img, rat, rev, outfit in testimonials_list:
        cursor.execute(
            "INSERT INTO testimonials (customer_name, role_or_location, image_url, rating, review_text, outfit_type) VALUES (?, ?, ?, ?, ?, ?);",
            (cname, loc, img, rat, rev, outfit)
        )

    # Section Media
    cursor.execute("DELETE FROM section_media;")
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
    for skey, stitle, ssub, sbtn_txt, sbtn_link, simg in default_sections_list:
        cursor.execute(
            "INSERT INTO section_media (section_key, title, subtitle, media_type, media_url, button_text, button_link) VALUES (?, ?, ?, 'image', ?, ?, ?);",
            (skey, stitle, ssub, simg, sbtn_txt, sbtn_link)
        )

    print("ALL tables and data successfully seeded to SQLite Cloud database (boutique_db)!")

if __name__ == "__main__":
    seed_sqlitecloud()
