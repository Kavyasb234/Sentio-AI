from app.database.base import Base
from app.database.connection import engine
from app.models.customer import Customer
from app.models.product import Product
# Import all models here
from app.models.user import User

print("Creating database tables...")

Base.metadata.create_all(bind=engine)

print("✅ Tables created successfully!")
