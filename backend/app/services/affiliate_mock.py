from .interfaces import IAffiliateService
from typing import Dict, Any, List
import random
import re


class AffiliateMockService(IAffiliateService):
    def _safe_float(self, value) -> float:
        if isinstance(value, (int, float)):
            return float(value)
        if isinstance(value, str):
            num = re.findall(r"[\d.]+", value)
            if num:
                try:
                    return float(num[0])
                except ValueError:
                    pass
        return 0.0

    def fetch_affiliate_products(self, suggestion_payload: Dict[str, Any]) -> List[Dict[str, Any]]:
        enriched = []
        for p in suggestion_payload.get("products", []):
            price = self._safe_float(p.get("price", 0))
            platform = random.choice(["Shopee", "Lazada", "TikTokShop"])
            affiliate_url = f"https://{platform.lower()}.example.com/affiliate/{p.get('id', random.randint(1000,9999))}?aff=SMARTFIT"
            commission = round(price * random.uniform(0.03, 0.15), 2)
            enriched.append({
                "id": str(p.get("id", f"mock-{random.randint(1000,9999)}")),
                "title": p.get("title", "Sản phẩm thời trang"),
                "price": price,
                "url": affiliate_url,
                "platform": platform,
                "commission_est": commission
            })
        return enriched
