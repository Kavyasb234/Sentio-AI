from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user_schema import UserCreate
from app.services.auth_service import hash_password


def create_user(db: Session, user: UserCreate):

    

    existing_user = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )

    

    if existing_user:
        return None

    new_user = User(
        name=user.name,
        email=user.email,
        password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user
    