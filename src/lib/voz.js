// Lectura en voz alta con la voz del propio dispositivo. Solo empieza cuando la persona lo pide.
import { useSyncExternalStore } from "react";
import { idioma } from "./lectura";

const syn = typeof window !== "undefined" ? window.speechSynthesis : null;
export const hayVoz = !!syn && "SpeechSynthesisUtterance" in window;
let activo = null;
const oyentes = new Set();
const poner = (id) => { activo = id; oyentes.forEach((f) => f()); };

export function detener() { if (hayVoz) syn.cancel(); if (activo) poner(null); }
export function leerEnVoz(id, partes) {
  if (!hayVoz) return;
  const mismo = activo === id;
  detener();
  if (mismo) return;
  const cod = { es: "es", en: "en", pt: "pt" }[idioma()];
  const pref = { es: ["es-CL", "es-419", "es-US", "es-MX"], en: ["en-GB", "en-US"], pt: ["pt-BR"] }[cod];
  const voces = syn.getVoices().filter((v) => v.lang.toLowerCase().startsWith(cod));
  const voz = pref.map((p) => voces.find((v) => v.lang.replace("_", "-") === p)).find(Boolean) || voces[0];
  // Frases cortas: algunos navegadores cortan los textos largos.
  const lista = [].concat(partes);
  lista.forEach((texto, i) => {
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = voz?.lang || pref[0];
    if (voz) u.voice = voz;
    u.rate = 0.9;
    const fin = () => { if (activo === id && i === lista.length - 1) poner(null); };
    u.onend = fin;
    u.onerror = (e) => { if (e.error !== "canceled" && e.error !== "interrupted" && activo === id) poner(null); };
    syn.speak(u);
  });
  poner(id);
}
export const useVoz = () => useSyncExternalStore((f) => { oyentes.add(f); return () => oyentes.delete(f); }, () => activo);
window.addEventListener("pagehide", detener);
