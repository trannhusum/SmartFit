// src/contexts/OutfitContext.js
import React, { createContext, useState } from "react";

export const OutfitContext = createContext();

export const OutfitProvider = ({ children }) => {
  const [current, setCurrent] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const pushHistory = (item) => setHistory((s) => [item, ...s]);

  return (
    <OutfitContext.Provider value={{ current, setCurrent, history, pushHistory, loading, setLoading }}>
      {children}
    </OutfitContext.Provider>
  );
};
