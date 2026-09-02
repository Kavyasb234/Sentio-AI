from pydantic import BaseModel


class DashboardSummary(BaseModel):
    total_sales: int
    total_revenue: float
    total_customers: int
    total_products: int
class TopProduct(BaseModel):
    product: str
    quantity_sold: int
    revenue: float
class TopCustomer(BaseModel):
    customer: str
    email: str
    total_spent: float
    orders: int
class LowStockProduct(BaseModel):
    product: str
    stock: int
class MonthlySales(BaseModel):
    month: str
    revenue: float