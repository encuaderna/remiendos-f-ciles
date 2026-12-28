import React from "react";
import { IDIOMAS, idioma, cambiarLectura } from "@/lib/lectura";
import { t } from "@/lib/i18n";

export default function SelectorIdioma({ largo = false }) {
  return (
    <div role="group" aria-label={t("Idioma")} className={`flex ${largo ? "flex-wrap gap-2" : "gap-1"}`}>
      {IDIOMAS.map(([cod, nombre]) => (
        <button key={cod} type="button" lang={cod} aria-pressed={idioma() === cod} aria-label={largo ? undefined : `${cod.toUpperCase()}, ${nombre}`}
          onClick={() => cambiarLectura("lang", cod)} className={`btn justify-center ${largo ? "" : "!px-2"}`}>
          {largo ? nombre : cod.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
