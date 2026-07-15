from fastapi import FastAPI

from app.api.users import router as user_router
from app.core.config import APP_NAME, APP_VERSION

app = FastAPI(
    title=APP_NAME,
    version=APP_VERSION,
    description="AI Powered Retail Intelligence Copilot"
)

app.include_router(user_router)


@app.get("/")
def home():
    print("HOME ENDPOINT CALLED")
    return {
        "application": APP_NAME,
        "version": APP_VERSION,
        "status": "Running"
    }