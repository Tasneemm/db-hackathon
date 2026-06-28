from pydantic import BaseModel
from typing import Optional

class User(BaseModel):
    username: str
    is_active: bool

    class Config:
        orm_mode = True

class UserCreate(User):
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class OAuth2PasswordRequestForm(BaseModel):
    username: str
    password: str
