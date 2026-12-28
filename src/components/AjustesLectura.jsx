import React from "react";
import { useLectura, cambiarLectura } from "@/lib/lectura";

const GRUPOS = [
  { clave: "fuente", titulo: "Letra", opciones: [["atk", "De la app"], ["dis", "Para dislexia"], ["sis", "Del sistema"]] },
  { clave: "escala", titulo: "Tamaño del texto", opciones: [[0.9, "A−"], [1, "A"], [1.15, "A+"], [1.3, "A++"], [1.5, "A+++"]] },
  { clave: "interlinea", titulo: "Espacio entre líneas", opciones: [["normal", "Normal"], ["amplia", "Amplio"]] },
  { clave: "contraste", titulo: "Contraste", opciones: [["normal", "Normal"], ["alto", "Alto"]] },
];

export default function AjustesLectura() {
  const prefs = useLectura();
  return (
    <div className="space-y-4">
      {GRUPOS.map(({ clave, titulo, opciones }) => (
        <div key={clave} role="radiogroup" aria-label={titulo}>
          <p className="text-sm font-semibold text-foreground mb-2">{titulo}</p>
          <div className="flex flex-wrap gap-2">
            {opciones.map(([valor, texto]) => {
              const activo = String(prefs[clave]) === String(valor) || (clave === "contraste" && valor === "normal" && prefs.contraste === "suave");
              return (
                <button key={valor} type="button" role="radio" aria-checked={activo} onClick={() => cambiarLectura(clave, valor)}
                  className={`min-h-[48px] min-w-[48px] px-4 py-2 rounded-xl border-2 text-sm font-medium ${activo ? "border-primary bg-primary/10 text-foreground" : "border-border bg-background text-foreground hover:bg-accent/20"}`}>
                  {texto}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <p className="text-xs text-muted-foreground">Estos ajustes también valen para las demás apps del taller que uses en este navegador.</p>
    </div>
  );
}
