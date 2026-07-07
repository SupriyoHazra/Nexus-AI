import os

from dotenv import load_dotenv

load_dotenv()


class Config:
    APP_NAME = "Nexus AI"
    APP_VERSION = "1.0.0"

    GEMINI_MODEL = "gemini-2.5-flash"

    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")