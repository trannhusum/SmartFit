# schemas.py
from pydantic import BaseModel
from typing import List, Optional, Dict

class Product(BaseModel):
    id: str
    title: str
    price: float
    url: str

class OutfitSuggestion(BaseModel):
    outfit_id: Optional[int] = None
    description: str
    images: List[str] = []
    products: List[Product] = []

class SuggestRequest(BaseModel):
    query: str
    gender: Optional[str] = "Không xác định" # Nam, Nữ, Đồng tính nam, v.v.
    age: Optional[str] = ""
    height: Optional[str] = "" # cm
    weight: Optional[str] = "" # kg

class SaveFavoriteRequest(BaseModel):
    outfit_id: int
    note: Optional[str] = None
class ReviewRequest(BaseModel):
    image_base64: str
    style_context: Optional[str] = "Một trang phục cá nhân"