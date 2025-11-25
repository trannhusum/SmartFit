# backend/services/interfaces.py
from abc import ABC, abstractmethod
from typing import Dict, Any, List

class IOutfitRepository(ABC):
    @abstractmethod
    def save_outfit(self, query: str, suggestion: Dict[str, Any]) -> int: pass
    @abstractmethod
    def get_outfit(self, outfit_id: int) -> Dict[str, Any]: pass
    @abstractmethod
    def list_outfits(self) -> List[Dict[str, Any]]: pass
    @abstractmethod
    def save_favorite(self, outfit_id: int, note: str) -> int: pass

class IOutfitSuggestionService(ABC):
    @abstractmethod
    def suggest(self, query: str, profile: Dict[str, Any] = None) -> Dict[str, Any]: 
        pass
    @abstractmethod
    def review_outfit(self, image_base64: str, context: Dict[str, Any]) -> Dict[str, Any]:
        pass


class IAffiliateService(ABC):
    @abstractmethod
    def fetch_affiliate_products(self, suggestion_payload: Dict[str, Any]) -> List[Dict[str, Any]]: pass