import React from "react";
import { Volume2, Square } from "lucide-react";
import { t } from "@/lib/i18n";
import { hayVoz, leerEnVoz, useVoz } from "@/lib/voz";

// que: nombre de lo que se lee (para lectores de pantalla); partes: textos a leer, en orden.
export default function Escuchar({ id, que, partes, className = "" }) {
  const activo = useVoz() === id;
  if (!hayVoz) return null;
  return (
    <button type="button" onClick={() => leerEnVoz(id, partes)} className={`btn ${className}`}
      aria-label={t(activo ? "Detener lectura: {x}" : "Escuchar: {x}", { x: que })}>
      {activo ? <Square className="h-5 w-5" aria-hidden="true" /> : <Volume2 className="h-5 w-5" aria-hidden="true" />}
      {t(activo ? "Detener" : "Escuchar")}
    </button>
  );
}
