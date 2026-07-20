from sqlalchemy import Float, Integer, String
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base


class Product(Base):
    __tablename__ = "products"

    id: Mapped[int] = mapped_column(primary_key=True)

    name: Mapped[str] = mapped_column(String(150))

    category: Mapped[str] = mapped_column(String(100))

    price: Mapped[float] = mapped_column(Float)

    stock: Mapped[int] = mapped_column(Integer)