"use client";

import { useEffect, useState } from "react";

export function useStoredData<T>(key: string, defaultValue: T) {
  const [data, setData] = useState<T>(defaultValue);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // shallow-merge with defaults so fields added after the user's
        // last save (schema changes) don't end up undefined
        const merged =
          parsed && typeof parsed === "object" && !Array.isArray(parsed)
            ? { ...defaultValue, ...parsed }
            : parsed;
        setData(merged);
      } catch {
        // ignore invalid saved data, keep default
      }
    }
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(key, JSON.stringify(data));
  }, [key, data, loaded]);

  return [data, setData, loaded] as const;
}
