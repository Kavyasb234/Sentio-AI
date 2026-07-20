from sqlalchemy.orm import Session

from app.models.sale import Sale
from app.models.sale_item import SaleItem
from app.models.product import Product
from app.schemas.sale_schema import SaleCreate


def create_sale(db: Session, sale: SaleCreate):

    total_amount = 0

    new_sale = Sale(
        customer_id=sale.customer_id,
        total_amount=0
    )

    db.add(new_sale)
    db.flush()

    for item in sale.items:

        product = (
            db.query(Product)
            .filter(Product.id == item.product_id)
            .first()
        )

        if product is None:
            return None

        if product.stock < item.quantity:
            return None

        subtotal = product.price * item.quantity

        sale_item = SaleItem(
            sale_id=new_sale.id,
            product_id=product.id,
            quantity=item.quantity,
            price=product.price,
            subtotal=subtotal
        )

        db.add(sale_item)

        product.stock -= item.quantity

        total_amount += subtotal

    new_sale.total_amount = total_amount

    db.commit()
    db.refresh(new_sale)

    return new_sale
def get_all_sales(db: Session):
    return db.query(Sale).all()
def get_sale_by_id(db: Session, sale_id: int):
    return (
        db.query(Sale)
        .filter(Sale.id == sale_id)
        .first()
    )
from app.models.customer import Customer


def get_invoice(db: Session, sale_id: int):

    sale = (
        db.query(Sale)
        .filter(Sale.id == sale_id)
        .first()
    )

    if sale is None:
        return None

    customer = (
        db.query(Customer)
        .filter(Customer.id == sale.customer_id)
        .first()
    )

    invoice_items = []

    for item in sale.items:

        invoice_items.append(
            {
                "product": item.product.name,
                "quantity": item.quantity,
                "price": item.price,
                "subtotal": item.subtotal
            }
        )

    return {
        "sale_id": sale.id,
        "customer": {
            "id": customer.id,
            "name": customer.name,
            "email": customer.email
        },
        "items": invoice_items,
        "total": sale.total_amount,
        "sale_date": sale.sale_date
    }