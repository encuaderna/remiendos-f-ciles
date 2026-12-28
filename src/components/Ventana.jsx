import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { t } from "@/lib/i18n";

// Ventana nativa: retiene el foco, se cierra con Escape y devuelve el foco al botón que la abrió.
export default function Ventana({ titulo, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const origen = document.activeElement;
    ref.current.showModal();
    return () => { if (origen?.isConnected) origen.focus(); };
  }, []);
  return (
    <dialog ref={ref} aria-label={titulo} onCancel={(e) => { e.preventDefault(); onClose(); }}
      className="bg-card text-foreground rounded-2xl border border-border p-4 w-[min(32rem,94vw)] max-h-[92vh] overflow-auto backdrop:bg-black/70">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h2 className="font-semibold text-lg">{titulo}</h2>
        <button type="button" className="btn" onClick={onClose}><X className="h-5 w-5" aria-hidden="true" /> {t("Cerrar")}</button>
      </div>
      {children}
    </dialog>
  );
}
