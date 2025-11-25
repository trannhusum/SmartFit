# repositories/interfaces.py
from abc import ABC, abstractmethod
from typing import Dict, Any, List
from ..schemas import OutfitSuggestion

class IOutfitRepository(ABC):
    @abstractmethod
    def save_outfit(self, query: str, suggestion: Dict[str, Any]) -> int:
        pass

    @abstractmethod
    def get_outfit(self, outfit_id: int) -> Dict[str, Any]:
        pass

    @abstractmethod
    def list_outfits(self) -> List[Dict[str, Any]]:
        pass

    @abstractmethod
    def save_favorite(self, outfit_id: int, note: str) -> int:
        pass
