import requests
import os
import random
from typing import List, Dict, Any
from .interfaces import IAffiliateService
import logging

logger = logging.getLogger(__name__)

class LazadaService(IAffiliateService):
    def __init__(self):
        self.api_key = os.getenv("RAPIDAPI_KEY")
        self.endpoint = "https://lazada-api.p.rapidapi.com/lazada/search/items"

    def _fallback_mock(self, keyword: str) -> List[Dict[str, Any]]:
        price = 250000
        commission = round(price * 0.05, 2)
        return [{
            "id": f"L_MOCK_{random.randint(100, 999)}",
            "title": f"MOCK: {keyword} - API Failed",
            "price": price,
            "url": "https://fallback.example.com/check-api-key",
            "image": "https://placehold.co/100x100/ff0000/ffffff?text=API+FAIL",
            "platform": "MOCK_LAZADA",
            "commission_est": commission,
            "sold_count": "10.0K",
            "review_info": {"average_score": "4.5", "review_count": "1000"}
        }]

    def fetch_affiliate_products(self, suggestion_payload: Dict[str, Any]) -> List[Dict[str, Any]]:
        keyword = suggestion_payload.get("description", "thời trang nam nữ")

        if not self.api_key or len(self.api_key) < 20:
            logger.warning("❌ RAPIDAPI_KEY is invalid or missing. Returning mock data.")
            return self._fallback_mock(keyword)

        headers = {
            "x-rapidapi-key": self.api_key,
            "x-rapidapi-host": "lazada-api.p.rapidapi.com"
        }
        params = {"keywords": keyword, "site": "vn", "page": "1", "sort": "pop"}

        logger.info(f"[LAZADA DEBUG] Calling API for keyword: '{keyword}'...")

        try:
            res = requests.get(self.endpoint, headers=headers, params=params, timeout=15)

            if res.status_code != 200:
                logger.error(f"❌ API returned ERROR Status Code: {res.status_code}. Response: {res.text[:100]}...")
                return []

            json_data = res.json()
            data_dict = json_data.get("data", {})

            if not isinstance(data_dict, dict):
                logger.warning(f"❌ 'data' key is not a dictionary. Got {type(data_dict).__name__}")
                return []

            product_list = data_dict.get("items", [])

            logger.info(f"✅ API returned JSON. Found {len(product_list)} items in 'data.items'.")

            results = []
            for item in product_list:
                if not isinstance(item, dict):
                    continue

                try:
                    price_str = item.get("price", "0")
                    price = float(price_str)
                except (TypeError, ValueError):
                    price = 0.0

                item_url = item.get("product_url")
                if not item_url:
                    item_url = f"https://lazada.vn/search?q={keyword.replace(' ', '+')}"

                commission = round(price * 0.05, 2)

                results.append({
                    "id": str(item.get("item_id", "")),
                    "title": item.get("title", ""),
                    "price": price,
                    "url": item_url,
                    "image": item.get("img", "https://placehold.co/100x100"),
                    "platform": "Lazada",
                    "commission_est": commission,
                    "sold_count": item.get("sold_count"),
                    "review_info": item.get("review_info", {})
                })

            return results

        except requests.exceptions.Timeout:
            logger.error("⚠️ API call timed out (15s).")
            return []
        except requests.exceptions.ConnectionError:
            logger.error("⚠️ Connection Error occurred (Network issue).")
            return []
        except Exception as e:
            logger.error(f"⚠️ General API error: {type(e).__name__}: {e}")
            return []
