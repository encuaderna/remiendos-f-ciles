// Idioma, lectura y modos de apoyo. Usa la misma clave y los mismos valores que las demás apps del taller.
import { useSyncExternalStore } from "react";
import { usarGuiasEn } from "./guides-data";

const CLAVE = "taller-apps:prefs";
const BASE = { fuente: "atk", contraste: "normal", escala: 1, interlinea: "normal", enfoque: false, calma: false, foco: false, modos: [], lang: null };
export const IDIOMAS = [["es", "Español"], ["en", "English"], ["pt", "Português"]];
const HTML_LANG = { es: "es-419", en: "en", pt: "pt-BR" };
const NOMBRE_APP = { es: "Remiendos Fáciles", en: "Easy Mending", pt: "Remendos Fáceis" };

// Cada modo ajusta varias opciones a la vez; se pueden combinar.
export const MODOS = {
  dislexia: { fuente: "dis", escala: 1.15, interlinea: "amplia" },
  tdah: { enfoque: true, contraste: "suave" },
  tea: { contraste: "suave", interlinea: "amplia", calma: true },
  visual: { contraste: "alto", escala: 1.3, interlinea: "amplia", foco: true },
};

const leer = () => {
  try { return { ...BASE, ...JSON.parse(localStorage.getItem(CLAVE) || "{}") }; } catch { return { ...BASE }; }
};
let actual = leer();
const oyentes = new Set();

export const idioma = () => {
  const l = actual.lang || (navigator.language || "es").slice(0, 2);
  return NOMBRE_APP[l] ? l : "es";
};
export const localeActual = () => ({ es: "es-CL", en: "en-GB", pt: "pt-BR" })[idioma()];
export const nombreApp = () => NOMBRE_APP[idioma()];

export function aplicarLectura() {
  const h = document.documentElement;
  const si = (v) => (v ? "si" : "no");
  usarGuiasEn(idioma());
  h.lang = HTML_LANG[idioma()];
  h.dataset.fuente = actual.fuente === "dis" ? "dislexia" : actual.fuente === "sis" ? "sistema" : "app";
  h.dataset.contraste = actual.contraste;
  h.dataset.interlinea = actual.interlinea === "amplia" ? "amplia" : "normal";
  h.dataset.enfoque = si(actual.enfoque);
  h.dataset.foco = si(actual.foco);
  h.dataset.calma = si(actual.calma);
  h.style.fontSize = `${Math.round((Number(actual.escala) || 1) * 100)}%`;
}
function guardar(cambios) {
  actual = { ...leer(), ...cambios };
  try { localStorage.setItem(CLAVE, JSON.stringify(actual)); } catch { /* sin espacio: vale solo para esta visita */ }
  aplicarLectura();
  oyentes.forEach((f) => f());
}
export const cambiarLectura = (clave, valor) => guardar({ [clave]: valor });
export function alternarModo(modo) {
  const activos = actual.modos || [];
  const encender = !activos.includes(modo);
  const modos = encender ? [...activos, modo] : activos.filter((x) => x !== modo);
  const cambios = { modos };
  for (const k of Object.keys(MODOS[modo])) {
    const otro = modos.find((m) => k in MODOS[m]);
    cambios[k] = encender ? MODOS[modo][k] : otro ? MODOS[otro][k] : BASE[k];
  }
  guardar(cambios);
}
export const useLectura = () =>
  useSyncExternalStore((f) => { oyentes.add(f); return () => oyentes.delete(f); }, () => actual);
window.addEventListener("storage", (e) => { if (e.key === CLAVE) { actual = leer(); aplicarLectura(); oyentes.forEach((f) => f()); } });
