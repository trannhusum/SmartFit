import logging
from typing import Dict, Any, List
from .interfaces import IOutfitSuggestionService, IAffiliateService
from ..repositories.interfaces import IOutfitRepository
from .lazada_service import LazadaService
from .affiliate_mock import AffiliateMockService

logger = logging.getLogger(__name__)

MAX_PRODUCTS_PER_KEYWORD = 3

def parse_sold_count(sold_count_str):
    if not sold_count_str:
        return 0
    sold_count_str = str(sold_count_str).upper().replace(',', '')
    if 'K' in sold_count_str:
        try:
            return float(sold_count_str.replace('K', '')) * 1000
        except ValueError:
            return 0
    if 'M' in sold_count_str:
        try:
            return float(sold_count_str.replace('M', '')) * 1000000
        except ValueError:
            return 0
    try:
        return int(sold_count_str)
    except ValueError:
        return 0

class OutfitService:
    def __init__(self, ai_service: IOutfitSuggestionService, affiliate_service: IAffiliateService, repo: IOutfitRepository):
        self.ai_service = ai_service
        self.repo = repo
        self.search_engine = LazadaService()
        self.mock_engine = AffiliateMockService()

    def suggest_outfit(self, query: str, profile: Dict[str, Any] = None) -> Dict[str, Any]:
        suggestion = self.ai_service.suggest(query, profile)
        suggestion["products"] = []
        for keyword in suggestion.get("search_keywords", []):
            try:
                search_results = self.search_engine.fetch_affiliate_products({"description": keyword})
            except Exception as e:
                logger.error(f"Error searching Lazada for '{keyword}': {e}")
                search_results = []
            items: List[Dict[str, Any]] = []
            if isinstance(search_results, dict) and 'items' in search_results:
                items = search_results.get("items", [])
            elif isinstance(search_results, list):
                items = search_results
            if items:
                def sort_by_quality(product):
                    raw_sold = product.get('sold_count', '0')
                    sales = parse_sold_count(raw_sold)
                    review_info = product.get('review_info', {})
                    raw_score = review_info.get('average_score', '0.0')
                    try:
                        rating = float(raw_score)
                    except ValueError:
                        rating = 0.0
                    raw_review_count = review_info.get('review_count', '0')
                    try:
                        review_count = int(raw_review_count)
                    except ValueError:
                        review_count = 0
                    return (sales, rating, review_count)
                sorted_items = sorted(items, key=sort_by_quality, reverse=True)
                top_items = sorted_items[:MAX_PRODUCTS_PER_KEYWORD]
                for product in top_items:
                    product["product_group_keyword"] = keyword
                    suggestion["products"].append(product)
        return suggestion

    def review_and_suggest_products(self, image_base64: str, context: Dict[str, Any] = None) -> Dict[str, Any]:
        review = self.ai_service.review_outfit(image_base64, context or {})
        review["products"] = []
        for keyword in review.get("search_keywords", []):
            try:
                search_results = self.search_engine.fetch_affiliate_products({"description": keyword})
            except Exception as e:
                logger.error(f"Error searching Lazada for '{keyword}' during review: {e}")
                search_results = []
            items: List[Dict[str, Any]] = []
            if isinstance(search_results, list):
                items = search_results
            if items:
                def sort_by_quality(product):
                    raw_sold = product.get('sold_count', '0')
                    sales = parse_sold_count(raw_sold)
                    review_info = product.get('review_info', {})
                    raw_score = review_info.get('average_score', '0.0')
                    try:
                        rating = float(raw_score)
                    except ValueError:
                        rating = 0.0
                    raw_review_count = review_info.get('review_count', '0')
                    try:
                        review_count = int(raw_review_count)
                    except ValueError:
                        review_count = 0
                    return (sales, rating, review_count)
                sorted_items = sorted(items, key=sort_by_quality, reverse=True)
                top_items = sorted_items[:MAX_PRODUCTS_PER_KEYWORD]
                for product in top_items:
                    product["product_group_keyword"] = keyword
                    review["products"].append(product)
        review["reviewed_image_base64"] = image_base64
        return review

    def save_new_outfit(self, query: str, suggestion: Dict[str, Any]) -> int:
        return self.repo.save_outfit(query, suggestion)

    def save_outfit_from_client(self, query: str, outfit_data: Dict[str, Any]) -> int:
        return self.repo.save_outfit(query, outfit_data)

    def get_outfit(self, outfit_id: int) -> Dict[str, Any]:
        return self.repo.get_outfit(outfit_id)

    def list_outfits(self) -> List[Dict[str, Any]]:
        return []
