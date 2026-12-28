import React from "react";
import { RECYCLING_IDEAS } from "@/lib/guides-data";
import { t } from "@/lib/i18n";
import Nivel from "@/components/Nivel";
import Escuchar from "@/components/Escuchar";

export default function Recycling() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-heading text-2xl font-bold">{t("Reciclaje textil")}</h1>
        <p>{t("Ideas simples para usar de nuevo la ropa que ya no te pones.")}</p>
      </div>
      <ul className="space-y-3">
        {RECYCLING_IDEAS.map((x, i) => (
          <li key={i} className="tarjeta space-y-2">
            <h2 className="font-semibold">{x.title}</h2>
            <Nivel level={x.difficulty} />
            <p>{x.description}</p>
            <p><strong>{t("Sirve con:")}</strong> {x.source}</p>
            <Escuchar id={`rec-${i}`} que={x.title} partes={[x.title, x.description, `${t("Sirve con:")} ${x.source}`]} />
          </li>
        ))}
      </ul>
    </div>
  );
}
