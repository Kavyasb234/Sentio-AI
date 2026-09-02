from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.schemas.dashboard_schema import DashboardSummary
from app.services.dashboard_service import (get_dashboard_summary,get_top_products,get_top_customers,get_low_stock_products,get_monthly_sales)
from app.schemas.dashboard_schema import (
    DashboardSummary,
    TopProduct,TopCustomer,LowStockProduct,MonthlySales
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
@router.get("/low-stock", response_model=list[LowStockProduct])
def low_stock(
    db: Session = Depends(get_db)
):
    return get_low_stock_products(db)

@router.get("/monthly-sales", response_model=list[MonthlySales])
def monthly_sales(
    db: Session = Depends(get_db)
):
    return get_monthly_sales(db)