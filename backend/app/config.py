import os

class Settings:
    PROJECT_NAME: str = "Classy Missy Wardrobe"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"
    
    SECRET_KEY: str = os.getenv("SECRET_KEY", "classy_missy_super_secret_boutique_jwt_key_2026")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7 # 7 days
    
    DATABASE_URL: str = os.getenv("DATABASE_URL", f"sqlite:///{os.path.join(os.path.dirname(os.path.dirname(__file__)), 'boutique.db')}")
    SQLITE_CLOUD_URL: str = os.getenv("SQLITE_CLOUD_URL", "sqlitecloud://cxqadpsedz.g1.sqlite.cloud:8860/boutique_db?apikey=NaoarKI2VH4EyiM8UabVamyz4w3BGLnBGUb8dgLL0wU")


    # Meta Instagram Graph API Token (Optional live token)
    INSTAGRAM_ACCESS_TOKEN: str = os.getenv("INSTAGRAM_ACCESS_TOKEN", "")
    INSTAGRAM_HANDLE: str = "classy_missy_wardrobe_"
    INSTAGRAM_URL: str = "https://www.instagram.com/classy_missy_wardrobe_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="

    UPLOAD_DIR: str = os.path.join(os.path.dirname(os.path.dirname(__file__)), "uploads")

settings = Settings()
