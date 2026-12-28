import React from "react";
import { useLectura, cambiarLectura, alternarModo } from "@/lib/lectura";
import { t } from "@/lib/i18n";

const MODOS = [
  ["dislexia", "Dislexia", "Letra para dislexia, texto más grande y más espacio."],
  ["tdah", "TDAH", "Muestra un paso a la vez, oculta los extras y usa colores suaves."],
  ["tea", "TEA", "Colores suaves, más espacio y sin sombras ni dibujos decorativos."],
  ["visual", "Baja visión", "Contraste alto, texto grande y foco del teclado más visible."],
];
const GRUPOS = [
  ["fuente", "Letra", [["atk", "De la app"], ["dis", "Para dislexia"], ["sis", "Del sistema"]]],
  ["escala", "Tamaño del texto", [[0.9, "90 %"], [1, "100 %"], [1.15, "115 %"], [1.3, "130 %"], [1.5, "150 %"]]],
  ["interlinea", "Espacio entre líneas y letras", [["normal", "Normal"], ["amplia", "Amplio"]]],
  ["contraste", "Contraste", [["suave", "Suave"], ["normal", "Normal"], ["alto", "Alto"]]],
  ["enfoque", "Modo enfoque", [[false, "Desactivado"], [true, "Activado"]]],
];

export function Opciones({ titulo, opciones, valor, onChange }) {
  return (
    <fieldset>
      <legend className="font-semibold mb-2">{titulo}</legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map(([v, l]) => <button key={String(v)} type="button" className="btn" aria-pressed={v === valor} onClick={() => onChange(v)}>{l}</button>)}
      </div>
    </fieldset>
  );
}

export default function AjustesLectura() {
  const prefs = useLectura();
  return (
    <>
      <section aria-labelledby="modos" className="tarjeta space-y-3">
        <h2 id="modos" className="font-semibold text-lg">{t("Modos de apoyo")}</h2>
        <p>{t("Cada modo ajusta varias opciones a la vez. Puedes combinarlos y cambiar cualquier opción después.")}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {MODOS.map(([k, l, d]) => (
            <button key={k} type="button" className="btn !block text-left !p-3" aria-pressed={(prefs.modos || []).includes(k)} onClick={() => alternarModo(k)}>
              <span className="block font-bold">{t(l)}</span><span className="block font-normal">{t(d)}</span>
            </button>
          ))}
        </div>
      </section>
      <section aria-labelledby="lectura" className="tarjeta space-y-5">
        <h2 id="lectura" className="font-semibold text-lg">{t("Lectura y vista")}</h2>
        {GRUPOS.map(([k, l, op]) => <Opciones key={k} titulo={t(l)} valor={prefs[k]} opciones={op.map(([v, x]) => [v, t(x)])} onChange={(v) => cambiarLectura(k, v)} />)}
        <p className="text-muted-foreground">{t("Estos ajustes también valen para las demás apps del taller que uses en este navegador.")}</p>
      </section>
    </>
  );
}
