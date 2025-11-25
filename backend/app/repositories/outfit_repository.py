# repositories/outfit_repository.py
import json
from typing import Dict, Any, List
from ..models import Outfit, Favorite
from ..db import SessionLocal
from .interfaces import IOutfitRepository

class OutfitRepository(IOutfitRepository):
    def __init__(self):
        self._session_factory = SessionLocal

    def save_outfit(self, query: str, suggestion: Dict[str, Any]) -> int:
        session = self._session_factory()
        try:
            outfit = Outfit(query_text=query, suggested=json.dumps(suggestion))
            session.add(outfit)
            session.commit()
            session.refresh(outfit)
            return outfit.id
        finally:
            session.close()

    def get_outfit(self, outfit_id: int) -> Dict[str, Any]:
        session = self._session_factory()
        try:
            outfit = session.query(Outfit).filter(Outfit.id == outfit_id).first()
            if not outfit:
                return None
            return {"id": outfit.id, "query": outfit.query_text, "suggested": json.loads(outfit.suggested)}
        finally:
            session.close()

    def list_outfits(self) -> List[Dict[str, Any]]:
        session = self._session_factory()
        try:
            rows = session.query(Outfit).order_by(Outfit.created_at.desc()).all()
            return [{"id": r.id, "query": r.query_text, "suggested": json.loads(r.suggested)} for r in rows]
        finally:
            session.close()

    def save_favorite(self, outfit_id: int, note: str) -> int:
        session = self._session_factory()
        try:
            fav = Favorite(outfit_id=outfit_id, note=note)
            session.add(fav)
            session.commit()
            session.refresh(fav)
            return fav.id
        finally:
            session.close()
