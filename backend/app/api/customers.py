from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.schemas.customer_schema import CustomerCreate, CustomerResponse
from app.services.customer_service import create_customer

router = APIRouter(
    prefix="/customers",
    tags=["Customers"]
)

@router.post(
    "/",
    response_model=CustomerResponse
)
def add_customer(
    customer: CustomerCreate,
    db: Session = Depends(get_db)
):
    new_customer = create_customer(db, customer)

    if new_customer is None:
        raise HTTPException(
            status_code=400,
            detail="Customer email already exists."
        )

    return new_customer