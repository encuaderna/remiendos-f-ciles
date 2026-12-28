import { useState, useEffect, useCallback } from "react";

const AVISO = "remiendos:guardado";

function readFromStorage(key, initialValue) {
  try {
    const item = window.localStorage.getItem(key);
    if (item === null) return initialValue;
    const parsed = JSON.parse(item);
    if (Array.isArray(initialValue) && !Array.isArray(parsed)) return initialValue;
    return parsed;
  } catch {
    return initialValue;
  }
}

// Avisa a toda la app que cambió una clave (o todas, si no se indica cuál).
export const avisarCambio = (key) => window.dispatchEvent(new CustomEvent(AVISO, { detail: key }));

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => readFromStorage(key, initialValue));

  useEffect(() => {
    const leer = () => setStoredValue(readFromStorage(key, initialValue));
    const otraPestana = (e) => { if (e.key === key || e.key === null) leer(); };
    const mismaPestana = (e) => { if (!e.detail || e.detail === key) leer(); };
    window.addEventListener("storage", otraPestana);
    window.addEventListener(AVISO, mismaPestana);
    return () => { window.removeEventListener("storage", otraPestana); window.removeEventListener(AVISO, mismaPestana); };
  }, [key]);

  const setValue = useCallback((value) => {
    const newValue = typeof value === "function" ? value(readFromStorage(key, initialValue)) : value;
    setStoredValue(newValue);
    try {
      window.localStorage.setItem(key, JSON.stringify(newValue));
      avisarCambio(key);
    } catch { /* sin espacio: vale solo para esta visita */ }
  }, [key]);

  return [storedValue, setValue];
}
