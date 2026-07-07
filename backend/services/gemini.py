import os

from dotenv import load_dotenv
from google import genai

from config import Config

load_dotenv()

client = genai.Client(
    api_key=Config.GEMINI_API_KEY
)


def ask_gemini(prompt: str) -> str:
    response = client.models.generate_content(
        model=Config.GEMINI_MODEL,
        contents=prompt
    )

    return response.text