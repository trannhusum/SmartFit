from fastapi import APIRouter, Depends, Body
from typing import Dict, Any
from ..schemas import SuggestRequest, ReviewRequest
from ..repositories.outfit_repository import OutfitRepository
from ..services.ai_gemini_service import AIGeminiService
from ..services.affiliate_mock import AffiliateMockService
from ..services.outfit_service import OutfitService

router = APIRouter(prefix="/api/outfits", tags=["outfits"])

def get_repo():
    return OutfitRepository()

def get_ai_service():
    return AIGeminiService()

def get_affiliate_service():
    return AffiliateMockService()

def get_outfit_service(
    repo=Depends(get_repo),
    ai=Depends(get_ai_service),
    affiliate=Depends(get_affiliate_service),
):
    return OutfitService(ai, affiliate, repo)

@router.post("/review")
def review_outfit(req: ReviewRequest, svc: OutfitService = Depends(get_outfit_service)):
    context = {"style_context": req.style_context}
    result = svc.review_and_suggest_products(req.image_base64, context)
    return result

@router.post("/suggest")
def suggest(req: SuggestRequest, svc: OutfitService = Depends(get_outfit_service)):
    profile = {
        "gender": req.gender,
        "age": req.age,
        "height": req.height,
        "weight": req.weight,
    }
    result = svc.suggest_outfit(req.query, profile)
    return result

@router.post("/save")
def save_selected_outfit(
    payload: Dict[str, Any] = Body(...),
    svc: OutfitService = Depends(get_outfit_service),
):
    query_text = payload.get("query", "Saved Outfit")
    suggestion_data = payload.get("suggestion", {})
    new_id = svc.save_outfit_from_client(query_text, suggestion_data)
    svc.repo.save_favorite(new_id, "User Saved")
    return {"outfit_id": new_id, "status": "saved"}
