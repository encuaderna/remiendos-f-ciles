import React, { useEffect, useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { t } from "@/lib/i18n";

// Botón de borrar que siempre pide confirmación en el mismo lugar.
export default function Borrar({ texto, nombre, aviso, si, onConfirm }) {
  const [abierto, setAbierto] = useState(false);
  const no = useRef(null);
  const inicio = useRef(null);
  const volver = useRef(false);
  useEffect(() => {
    if (abierto) no.current?.focus();
    else if (volver.current) { volver.current = false; inicio.current?.focus(); }
  }, [abierto]);
  if (!abierto) return (
    <button ref={inicio} type="button" onClick={() => setAbierto(true)} className="btn text-destructive" aria-label={nombre}>
      <Trash2 className="h-5 w-5" aria-hidden="true" /> {texto || t("Borrar")}
    </button>
  );
  return (
    <div role="group" aria-label={nombre || texto || t("Borrar")} className="w-full rounded-xl border-2 border-destructive p-3 space-y-3">
      <p role="alert" className="text-foreground font-medium">{aviso || t("¿Borrar? No se puede deshacer.")}</p>
      <div className="flex flex-wrap gap-2">
        <button ref={no} type="button" className="btn" onClick={() => { volver.current = true; setAbierto(false); }}>{t("Cancelar")}</button>
        <button type="button" className="btn text-destructive" onClick={() => { setAbierto(false); onConfirm(); }}>{si || t("Sí, borrar")}</button>
      </div>
    </div>
  );
}
