import React from "react";
import { X, ShieldCheck } from "lucide-react";
import { TOOLS, SECURITY_TIPS } from "@/lib/guides-data";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { t } from "@/lib/i18n";
import Emoji from "@/components/Emoji";
import Escuchar from "@/components/Escuchar";

export default function Tools() {
  const [cerrado, setCerrado] = useLocalStorage("remiendos-tools-tip-dismissed", false);
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-heading text-2xl font-bold">{t("Herramientas y materiales")}</h1>
        <p>{t("Estas son las cosas básicas para empezar a remendar. No necesitas comprar todo de una vez.")}</p>
        <Escuchar id="herramientas" que={t("Herramientas y materiales")} partes={TOOLS.map((x) => `${x.name}. ${x.description}`)} />
      </div>
      {!cerrado && (
        <div className="accesorio tarjeta border-primary space-y-3">
          <p className="font-semibold">{t("¿Recién empiezas?")}</p>
          <p>{t("Para la mayoría de los arreglos bastan tres cosas: aguja, hilo y tijera. Puedes sumar el resto poco a poco.")}</p>
          <button type="button" className="btn" onClick={() => setCerrado(true)}><X className="h-5 w-5" aria-hidden="true" /> {t("Cerrar este consejo")}</button>
        </div>
      )}
      <ul className="space-y-3">
        {TOOLS.map((x) => (
          <li key={x.icon} className="tarjeta flex items-start gap-3">
            <Emoji className="text-2xl">{x.icon}</Emoji>
            <div><h2 className="font-semibold">{x.name}</h2><p>{x.description}</p></div>
          </li>
        ))}
      </ul>
      <section aria-labelledby="seg" className="space-y-3">
        <h2 id="seg" className="flex items-center gap-2 font-semibold text-lg"><ShieldCheck className="h-6 w-6 text-primary" aria-hidden="true" /> {t("Consejos de seguridad")}</h2>
        <Escuchar id="seguridad" que={t("Consejos de seguridad")} partes={SECURITY_TIPS.map((x) => `${x.title}. ${x.tip}`)} />
        <ul className="space-y-3">
          {SECURITY_TIPS.map((x) => (
            <li key={x.icon} className="tarjeta flex items-start gap-3">
              <Emoji className="text-2xl">{x.icon}</Emoji>
              <div><h3 className="font-semibold">{x.title}</h3><p>{x.tip}</p></div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
