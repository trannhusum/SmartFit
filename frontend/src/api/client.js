const API_BASE = "http://10.0.2.2:8000/api";

export async function suggestOutfit(query, userProfile) {
    const bodyData = {
        query: query,
        ...userProfile
    };

    const res = await fetch(`${API_BASE}/outfits/suggest`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData)
    });

    if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || `HTTP error ${res.status} from server.`);
    }

    try {
        return res.json();
    } catch (e) {
        console.error("JSON Parse Error:", e);
        throw new Error("Malformed response data (JSON Parse Error).");
    }
}

export async function getOutfit(outfitId) {
    const res = await fetch(`${API_BASE}/outfits/${outfitId}`);
    if (!res.ok) throw new Error("Not found");
    return res.json();
}

export async function listOutfits() {
    const res = await fetch(`${API_BASE}/outfits/`);
    if (!res.ok) throw new Error("API error");
    return res.json();
}

export async function saveFavorite(outfitId, note) {
    const res = await fetch(`${API_BASE}/outfits/favorite`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ outfit_id: outfitId, note })
    });
    if (!res.ok) throw new Error("API error");
    return res.json();
}

export async function saveGeneratedOutfit(query, suggestionData) {
    const res = await fetch(`${API_BASE}/outfits/save`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            query: query,
            suggestion: suggestionData
        })
    });

    if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Error saving outfit");
    }
    return res.json();
}

export async function reviewOutfit(imageBase64, styleContext) {
    const contextObject = {
        style_context: typeof styleContext === "string"
            ? styleContext
            : (styleContext && styleContext.style_context) || "Nhận xét tổng quát"
    };

    const bodyData = {
        image_base64: imageBase64,
        context: contextObject
    };

    const res = await fetch(`${API_BASE}/outfits/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData)
    });

    if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || `HTTP error ${res.status} from server.`);
    }

    try {
        return res.json();
    } catch (e) {
        console.error("JSON Parse Error:", e);
        throw new Error("Malformed response data (JSON Parse Error).");
    }
}
