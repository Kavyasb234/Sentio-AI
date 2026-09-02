from fastapi import FastAPI

from app.api.users import router as user_router
from app.api.customers import router as customer_router
from app.api.products import router as product_router
from app.core.config import APP_NAME, APP_VERSION
from app.api.sales import router as sale_router
from app.api.dashboard import router as dashboard_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    
    title=APP_NAME,
    version=APP_VERSION,
    description="AI Powered Retail Intelligence Copilot"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(user_router)
app.include_router(customer_router)
app.include_router(product_router)
app.include_router(sale_router)
app.include_router(dashboard_router)


@app.get("/")
def home():
    return {
        "application": APP_NAME,
        "version": APP_VERSION,
        "status": "Running"
    }