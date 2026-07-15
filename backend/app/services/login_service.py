from sqlalchemy.orm import Session
import bcrypt

from app.models.user import User
from app.schemas.login_schema import UserLogin
from app.services.jwt_service import create_access_token


def login_user(db: Session, user: UserLogin):

    db_user = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )

    if db_user is None:
        return None

    password_correct = bcrypt.checkpw(
        user.password.encode(),
        db_user.password.encode()
    )

    if not password_correct:
        return None

    token = create_access_token(
        {
            "sub": db_user.email
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }