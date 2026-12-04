
import os
import asyncio
from pathlib import Path
from dotenv import load_dotenv
from google import genai

print("Starting Gemini API test...", flush=True)

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

api_key = os.getenv("GEMINI_API_KEY")
model = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")

async def test_gemini():

    if not api_key:
        print("ERROR: API KEY NOT FOUND", flush=True)
        return

    print("API key detected.", flush=True)
    print("Testing model:", model, flush=True)

    try:
        client = genai.Client(api_key=api_key)

        response = await client.aio.models.generate_content(
            model=model,
            contents="Hello Gemini! Reply with API WORKING."
        )

        print("\nSUCCESS!", flush=True)
        print("Gemini response:", response.text, flush=True)

    except Exception as e:
        print("\nGEMINI TEST FAILED", flush=True)
        print("Error type:", type(e).__name__, flush=True)
        print("Error details:", str(e), flush=True)

asyncio.run(test_gemini())
