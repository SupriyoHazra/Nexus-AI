from services.gemini import ask_gemini

def stream_response(message: str):
    """
    Placeholder for future streaming support.
    Currently returns the full response.
    """
    return ask_gemini(message)