import { useContext } from "react";
import { OutfitContext } from "../contexts/OutfitContext";
import * as api from "../api/client";

export default function useOutfitSuggest() {
  const { setCurrent, pushHistory, setLoading } = useContext(OutfitContext);

  async function suggest(query, profile) {
    setLoading(true);
    try {
      const res = await api.suggestOutfit(query, profile);
      setCurrent(res);
      pushHistory(res);
      return res;
    } finally {
      setLoading(false);
    }
  }

  return { suggest };
}
