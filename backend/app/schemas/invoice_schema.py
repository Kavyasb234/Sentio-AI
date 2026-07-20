from datetime import datetime
from pydantic import BaseModel


class InvoiceItem(BaseModel):
    product: str
    quantity: int
    price: float
    subtotal: float


class CustomerInfo(BaseModel):
    id: int
    name: str
    email: str


class InvoiceResponse(BaseModel):
    sale_id: int
    customer: CustomerInfo
    items: list[InvoiceItem]
    total: float
    sale_date: datetime