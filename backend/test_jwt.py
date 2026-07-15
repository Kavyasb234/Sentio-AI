from app.services.jwt_service import create_access_token

token = create_access_token(
    {
        "sub": "kavya@gmail.com"
    }
)

print(token)