// Preferencias de lectura compartidas con las demás apps del taller (misma clave y mismos valores).
import { useSyncExternalStore } from "react";

const CLAVE = "taller-apps:prefs";
const BASE = { fuente: "atk", contraste: "normal", escala: 1, interlinea: "normal" };

const leer = () => {
  try { return { ...BASE, ...JSON.parse(localStorage.getItem(CLAVE) || "{}") }; } catch { return { ...BASE }; }
};
let actual = leer();
const oyentes = new Set();

export function aplicarLectura() {
  const h = document.documentElement;
  h.dataset.fuente = actual.fuente === "dis" ? "dislexia" : actual.fuente === "sis" ? "sistema" : "app";
  h.dataset.contraste = actual.contraste === "alto" ? "alto" : "normal";
  h.dataset.interlinea = actual.interlinea === "amplia" ? "amplia" : "normal";
  h.style.fontSize = `${Math.round((Number(actual.escala) || 1) * 100)}%`;
}
export function cambiarLectura(clave, valor) {
  actual = { ...leer(), [clave]: valor };
  try { localStorage.setItem(CLAVE, JSON.stringify(actual)); } catch { /* sin espacio: vale solo para esta visita */ }
  aplicarLectura();
  oyentes.forEach((f) => f());
}
export const useLectura = () =>
  useSyncExternalStore((f) => { oyentes.add(f); return () => oyentes.delete(f); }, () => actual);
