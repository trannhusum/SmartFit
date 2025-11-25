import os
import json
import logging
import re
import textwrap
from typing import Dict, Any, Optional
from .interfaces import IOutfitSuggestionService
from ..config import GEMINI_API_KEY
import base64

logger = logging.getLogger(__name__)

ggen = None
SDK = None
try:
    import google.genai as ggen
    SDK = "google-genai"
except Exception:
    try:
        import google.generativeai as ggen
        SDK = "google-generativeai"
    except Exception:
        pass

Part = None
if SDK == "google-genai":
    try:
        from google.genai.types import Part
    except Exception:
        try:
            from google.genai.types import Content as Part
        except Exception:
            Part = None
elif SDK == "google-generativeai":
    try:
        from google.generativeai.types import Part
    except Exception:
        Part = None


class AIGeminiService(IOutfitSuggestionService):
    def __init__(self):
        if not GEMINI_API_KEY:
            raise RuntimeError("GEMINI_API_KEY not found")
        if ggen is None:
            raise RuntimeError("Google GenAI SDK not installed")
        try:
            self.client = ggen.Client(api_key=GEMINI_API_KEY)
        except Exception as e:
            raise RuntimeError(f"Lỗi khi khởi tạo Gemini Client: {e}")

    def _call_model(self, prompt: str) -> str:
        model = "gemini-2.5-flash"
        try:
            response = None
            if SDK == "google-genai":
                response = self.client.models.generate_content(model=model, contents=prompt)
            elif hasattr(self.client, "generate_content"):
                response = self.client.generate_content(model=model, contents=prompt)
            elif hasattr(self.client, "text") and hasattr(self.client.text, "generate"):
                response = self.client.text.generate(model=model, prompt=prompt)
            else:
                raise AttributeError("Không tìm thấy phương thức generate_content/generate hợp lệ trong Gemini Client.")
            if hasattr(response, "text"):
                return response.text.strip()
            if hasattr(response, "output_text"):
                return response.output_text.strip()
            return str(response)
        except Exception as e:
            logger.error("❌ Gemini API error (Text-only): %s", e)
            return '{"description": "Lỗi: Không thể tạo gợi ý.", "search_keywords": []}'

    def _call_model_multimodal(self, prompt: str, image_base64: str) -> str:
        try:
            image_bytes = base64.b64decode(image_base64)
            image_part = None
            if Part is not None and hasattr(Part, "from_bytes"):
                try:
                    image_part = Part.from_bytes(data=image_bytes, mime_type='image/jpeg')
                except Exception:
                    logger.warning("Part.from_bytes failed, using raw base64 as fallback.")
                    image_part = image_base64
            if image_part is None:
                logger.warning("Part type not available, attempting to use raw base64 as image content.")
                image_part = image_base64
            model = "gemini-2.5-flash"
            contents = [prompt, image_part]
            response = None
            if SDK == "google-genai":
                response = self.client.models.generate_content(model=model, contents=contents)
            elif hasattr(self.client, "generate_content"):
                response = self.client.generate_content(model=model, contents=contents)
            else:
                logger.warning("No multimodal generate method available; falling back to text-only analysis.")
                return self._call_model(prompt + "\n[HÌNH ẢNH ĐƯỢC ĐÍNH KÈM - PHÂN TÍCH ĐƯỢC YÊU CẦU]")
            if hasattr(response, "text"):
                return response.text.strip()
            if hasattr(response, "output_text"):
                return response.output_text.strip()
            if hasattr(response, "candidates") and response.candidates:
                parts = getattr(response.candidates[0], "content", None)
                if parts and hasattr(parts, "parts"):
                    p = parts.parts
                    if p and hasattr(p[0], "text"):
                        return p[0].text.strip()
            logger.warning(f"Phản hồi Gemini không có text/output_text. SDK: {SDK}")
            return str(response)
        except Exception as e:
            logger.error(" ❌ Gemini Multimodal API error: %s", e)
            return '{"description": "Lỗi: Không thể phân tích hình ảnh.", "search_keywords": []}'

    def review_outfit(self, image_base64: str, context: Dict[str, Any]) -> Dict[str, Any]:
        style_context = context.get("style_context", "một trang phục bất kỳ")
        prompt = textwrap.dedent(f"""
            Bạn là SmartFit, stylist cá nhân chuyên nghiệp.

            Yêu cầu: Hãy phân tích và đưa ra nhận xét chuyên sâu (BẰNG TIẾNG VIỆT) về trang phục trong hình ảnh dưới đây.

            Nội dung nhận xét:
            1. Đánh giá tổng thể (phù hợp, không phù hợp, phong cách gì).
            2. Điểm mạnh (màu sắc, phom dáng, phụ kiện).
            3. Điểm cần cải thiện (mẹo thay đổi để outfit hoàn hảo hơn).
            4. Gợi ý 3 từ khóa tìm kiếm cho các món đồ tương tự hoặc đồ thay thế (Keywords).

            Yêu cầu người dùng: "{style_context}"

            **Trích xuất duy nhất một đối tượng JSON (KHÔNG DÙNG MARKDOWN)**:
            {{
                "description": "Nhận xét chi tiết của stylist (tiếng Việt).",
                "search_keywords": ["tên món 1", "tên món 2", "tên món 3"]
            }}
        """).strip()
        raw = self._call_model_multimodal(prompt, image_base64)
        try:
            m = re.search(r"\{.*\}", raw, flags=re.S)
            json_str = m.group(0) if m else raw
            data = json.loads(json_str)
        except Exception:
            data = {"description": f"Lỗi phân tích nhận xét cho: {style_context}", "search_keywords": []}
        return {
            "description": data.get("description", ""),
            "search_keywords": data.get("search_keywords", []),
            "products": []
        }

    def suggest(self, query: str, profile: Dict[str, Any] = None) -> Dict[str, Any]:
        user_info = ""
        if profile:
            gender = profile.get("gender", "Không rõ")
            age = profile.get("age", "Không rõ")
            height = profile.get("height", "Không rõ")
            weight = profile.get("weight", "Không rõ")
            user_info = textwrap.dedent(f"""
                THÔNG TIN NGƯỜI DÙNG:
                - Giới tính/Bản dạng: {gender}
                - Độ tuổi: {age}
                - Chiều cao: {height} cm
                - Cân nặng: {weight} kg
            """).strip()
        prompt = textwrap.dedent(f"""
            Bạn là SmartFit — stylist cá nhân chuyên nghiệp.

            {user_info}

            YÊU CẦU CỦA NGƯỜI DÙNG: "{query}"

            Nhiệm vụ:
            1. Phân tích vóc dáng dựa trên chiều cao/cân nặng (ví dụ: gầy, đậm người, cân đối) và đề xuất mẹo phối đồ phù hợp với giới tính và độ tuổi.
            2. Gợi ý 1 outfit cụ thể.
            3. Liệt kê 3-4 món đồ cần tìm mua (từ khóa tìm kiếm).

            Trả về JSON (không markdown):
            {{
                "description": "Mô tả chi tiết outfit, giải thích tại sao hợp với dáng người này (tiếng Việt)",
                "search_keywords": ["tên món 1", "tên món 2", "tên món 3"]
            }}
        """).strip()
        raw = self._call_model(prompt)
        try:
            m = re.search(r"\{.*\}", raw, flags=re.S)
            json_str = m.group(0) if m else raw
            data = json.loads(json_str)
        except Exception:
            data = {"description": f"Gợi ý cho: {query}", "search_keywords": [query]}
        return {
            "description": data.get("description", ""),
            "search_keywords": data.get("search_keywords", []),
            "products": []
        }
