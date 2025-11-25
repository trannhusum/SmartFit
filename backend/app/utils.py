# utils.py
import json
def ensure_json(obj):
    if isinstance(obj, str):
        return json.loads(obj)
    return obj
