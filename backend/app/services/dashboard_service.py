from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.sale import Sale
from app.models.sale_item import SaleItem
from app.models.customer import Customer
from app.models.product import Product
from sqlalchemy import func


def get_dashboard_summary(db: Session):

    total_sales = db.query(Sale).count()

    total_customers = db.query(Customer).count()

    total_products = db.query(Product).count()

    total_revenue = (
        db.query(func.sum(Sale.total_amount))
        .scalar()
        or 0
    )

    return {
        "total_sales": total_sales,
        "total_revenue": total_revenue,
        "total_customers": total_customers,
        "total_products": total_products,
    }


def get_top_products(db: Session):

    results = (
        db.query(
            Product.name.label("product"),
            func.sum(SaleItem.quantity).label("quantity_sold"),
            func.sum(SaleItem.subtotal).label("revenue")
        )
        .join(SaleItem, Product.id == SaleItem.product_id)
        .group_by(Product.name)
        .order_by(func.sum(SaleItem.quantity).desc())
        .all()
    )

    return [
        {
            "product": row.product,
            "quantity_sold": row.quantity_sold,
            "revenue": row.revenue,
        }
        for row in results
    ]
def get_top_customers(db: Session):

    results = (
        db.query(
            Customer.name.label("customer"),
            Customer.email.label("email"),
            func.sum(Sale.total_amount).label("total_spent"),
            func.count(Sale.id).label("orders")
        )
        .join(Sale, Customer.id == Sale.customer_id)
        .group_by(Customer.id, Customer.name, Customer.email)
        .order_by(func.sum(Sale.total_amount).desc())
        .all()
    )

    return [
        {
            "customer": row.customer,
            "email": row.email,
            "total_spent": row.total_spent,
            "orders": row.orders,
        }
        for row in results
    ]
def get_low_stock_products(db: Session):

    products = (
        db.query(Product)
        .filter(Product.stock < 5)
        .all()
    )

    return [
        {
            "product": product.name,
            "stock": product.stock
        }
        for product in products
    ]

from sqlalchemy import func


def get_monthly_sales(db: Session):

    month = func.date_trunc("month", Sale.sale_date)

    results = (
        db.query(
            month.label("month"),
            func.sum(Sale.total_amount).label("revenue")
        )
        .group_by(month)
        .order_by(month)
        .all()
    )

    return [
        {
            "month": row.month.strftime("%Y-%m"),
            "revenue": row.revenue
        }
        for row in results
    ]