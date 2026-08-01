import requests
import json
import os
from app.database import SessionLocal
from app.models.all_models import InstagramMedia
from app.config import settings

DEFAULT_HANDLE = settings.INSTAGRAM_HANDLE
INSTAGRAM_ACCOUNT_URL = settings.INSTAGRAM_URL

NEW_INSTAGRAM_ITEMS = [
    {
        "handle": DEFAULT_HANDLE,
        "media_type": "image",
        "media_url": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80",
        "caption": "Hand-crafted royal velvet zardosi bridal lehenga! Designed exclusively for our bride ✨ Tag @classy_missy_wardrobe_ to get featured!",
        "likes_count": 2840,
        "comments_count": 142,
        "permalink": INSTAGRAM_ACCOUNT_URL
    },
    {
        "handle": DEFAULT_HANDLE,
        "media_type": "video",
        "media_url": "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=80",
        "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        "caption": "Behind the scenes tailoring video reel! 🎬 Watch this handloom Kanjivaram silk saree turn into a ready-to-wear designer pleated ensemble. #classy_missy_wardrobe_",
        "likes_count": 4510,
        "comments_count": 312,
        "permalink": INSTAGRAM_ACCOUNT_URL
    },
    {
        "handle": DEFAULT_HANDLE,
        "media_type": "image",
        "media_url": "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80",
        "caption": "Champagne crystal droplet cocktail gown for evening reception. Fitted to perfection! 💖 @classy_missy_wardrobe_",
        "likes_count": 3190,
        "comments_count": 184,
        "permalink": INSTAGRAM_ACCOUNT_URL
    },
    {
        "handle": DEFAULT_HANDLE,
        "media_type": "video",
        "media_url": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=1000&q=80",
        "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        "caption": "Little princess birthday ballgown fitting! 🎀 Double net flare with cotton lining for ultra comfort. @classy_missy_wardrobe_",
        "likes_count": 5890,
        "comments_count": 420,
        "permalink": INSTAGRAM_ACCOUNT_URL
    },
    {
        "handle": DEFAULT_HANDLE,
        "media_type": "image",
        "media_url": "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1000&q=80",
        "caption": "Emerald green flared georgette Anarkali suit with heavy zari embroidery. Shipped to London today! ✈️ @classy_missy_wardrobe_",
        "likes_count": 2410,
        "comments_count": 115,
        "permalink": INSTAGRAM_ACCOUNT_URL
    },
    {
        "handle": DEFAULT_HANDLE,
        "media_type": "image",
        "media_url": "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80",
        "caption": "Midnight Opal Indo-Western draped lehenga set featuring pure mirror work jacket ✨ @classy_missy_wardrobe_",
        "likes_count": 3980,
        "comments_count": 204,
        "permalink": INSTAGRAM_ACCOUNT_URL
    },
    {
        "handle": DEFAULT_HANDLE,
        "media_type": "video",
        "media_url": "https://images.unsplash.com/photo-1549062572-544a64fb0c56?auto=format&fit=crop&w=1000&q=80",
        "video_url": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        "caption": "Client fitting video reel! 🎥 Sangeet floral lehenga with 3D dupion flowers. @classy_missy_wardrobe_",
        "likes_count": 6120,
        "comments_count": 510,
        "permalink": INSTAGRAM_ACCOUNT_URL
    },
    {
        "handle": DEFAULT_HANDLE,
        "media_type": "image",
        "media_url": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80",
        "caption": "Pastel peach organza dupatta with pearl hand-beading. Designed for our bride @classy_missy_wardrobe_",
        "likes_count": 2760,
        "comments_count": 138,
        "permalink": INSTAGRAM_ACCOUNT_URL
    }
]

def fetch_and_sync_instagram():
    db = SessionLocal()
    token = settings.INSTAGRAM_ACCESS_TOKEN or os.getenv("INSTAGRAM_ACCESS_TOKEN")

    try:
        if token:
            print("Fetching live media directly from Meta Instagram Graph API...")
            api_url = f"https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url,timestamp&access_token={token}"
            res = requests.get(api_url, timeout=10)
            if res.status_code == 200:
                data = res.json().get("data", [])
                if data:
                    db.query(InstagramMedia).delete()
                    db.commit()

                    for item in data:
                        m_type = "video" if item.get("media_type") == "VIDEO" else "image"
                        m_url = item.get("media_url") or item.get("thumbnail_url") or ""
                        v_url = item.get("media_url") if m_type == "video" else None

                        new_post = InstagramMedia(
                            handle=DEFAULT_HANDLE,
                            media_type=m_type,
                            media_url=m_url,
                            video_url=v_url,
                            caption=item.get("caption", f"Boutique creation @{DEFAULT_HANDLE}"),
                            likes_count=1250,
                            comments_count=64,
                            permalink=item.get("permalink", INSTAGRAM_ACCOUNT_URL)
                        )
                        db.add(new_post)
                    db.commit()
                    print(f"Live Graph API sync complete: fetched {len(data)} items!")
                    return len(data)

        # Fallback to local curated Instagram items for @classy_missy_wardrobe_
        db.query(InstagramMedia).delete()
        db.commit()

        for item in NEW_INSTAGRAM_ITEMS:
            new_post = InstagramMedia(**item)
            db.add(new_post)
        db.commit()
        print(f"Successfully synced {len(NEW_INSTAGRAM_ITEMS)} Instagram items for @{DEFAULT_HANDLE}!")
        return len(NEW_INSTAGRAM_ITEMS)

    except Exception as e:
        print(f"Error syncing Instagram media: {e}")
        db.rollback()
        return 0
    finally:
        db.close()

if __name__ == "__main__":
    fetch_and_sync_instagram()
