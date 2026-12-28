import React from "react";
import { t } from "@/lib/i18n";

export default function Barra({ titulo, hechas, total }) {
  return (
    <div>
      <p className="flex flex-wrap justify-between gap-x-3 mb-2"><span className="font-medium">{titulo}</span><span>{t("{a} de {b} guías", { a: hechas, b: total })}</span></p>
      <div aria-hidden="true" className="w-full rounded-full h-3 border border-foreground/60 overflow-hidden">
        <div className="bg-primary h-full" style={{ width: `${total ? Math.round((hechas / total) * 100) : 0}%` }} />
      </div>
    </div>
  );
}
