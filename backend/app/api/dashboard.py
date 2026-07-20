from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.schemas.dashboard_schema import DashboardSummary
from app.services.dashboard_service import (get_dashboard_summary,get_top_products,get_top_customers)
from app.schemas.dashboard_schema import (
    DashboardSummary,
    TopProduct,TopCustomer
)


router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/summary", response_model=DashboardSummary)
def dashboard_summary(
    db: Session = Depends(get_db)
):
    return get_dashboard_summary(db)
@router.get("/top-products", response_model=list[TopProduct])
def top_products(
    db: Session = Depends(get_db)
):
    return get_top_products(db)
@router.get("/top-customers", response_model=list[TopCustomer])
def top_customers(
    db: Session = Depends(get_db)
):
    return get_top_customers(db)
