from .interfaces import IOutfitSuggestionService
from typing import Dict, Any, List
import random

class AIMockService(IOutfitSuggestionService):
    def suggest(self, query: str) -> Dict[str, Any]:
        q_lower = (query or "").lower()
        tags = []
        if "hàn quốc" in q_lower or "han" in q_lower or "korean" in q_lower:
            tags.append("korean")
        if "đi làm" in q_lower or "lịch sự" in q_lower or "formal" in q_lower:
            tags.append("formal")
        if "cà phê" in q_lower or "đi chơi" in q_lower or "năng động" in q_lower:
            tags.append("casual")
        if not tags:
            tags.append("casual")

        description = f"Outfit gợi ý cho '{query}'. Phong cách: {', '.join(tags)}."
        images = [
            "https://via.placeholder.com/400x600.png?text=Top",
            "https://via.placeholder.com/400x600.png?text=Bottom",
            "https://via.placeholder.com/400x600.png?text=Shoes"
        ]

        products = [
            {"id": f"p-{random.randint(1000,9999)}", "title": f"{tags[0].capitalize()} Shirt", "price": round(random.uniform(10,50),2), "url": "https://example.com/p/1"},
            {"id": f"p-{random.randint(1000,9999)}", "title": f"{tags[0].capitalize()} Pants", "price": round(random.uniform(15,80),2), "url": "https://example.com/p/2"},
            {"id": f"p-{random.randint(1000,9999)}", "title": f"{tags[0].capitalize()} Shoes", "price": round(random.uniform(20,120),2), "url": "https://example.com/p/3"},
        ]

        return {
            "description": description,
            "images": images,
            "products": products
        }
