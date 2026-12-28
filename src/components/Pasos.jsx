import React, { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { useLectura } from "@/lib/lectura";
import { detener } from "@/lib/voz";
import { t } from "@/lib/i18n";
import Escuchar from "@/components/Escuchar";

export default function Pasos({ guide }) {
  const { enfoque } = useLectura();
  const [vista, setVista] = useLocalStorage("remiendos-vista-pasos", null); // "uno" | "todos" | null: según el modo enfoque
  const [guardado, setGuardado] = useLocalStorage(`remiendos-paso-${guide.id}`, 0);
  const uno = vista ? vista === "uno" : enfoque;
  const n = guide.steps.length;
  const i = Math.min(Math.max(Number(guardado) || 0, 0), n - 1);
  const texto = useRef(null);
  const mover = useRef(false);
  const ir = (k) => { detener(); mover.current = true; setGuardado(k); };
  useEffect(() => { if (mover.current) { mover.current = false; texto.current?.focus(); } }, [i]);

  return (
    <section aria-labelledby="pasos" className="tarjeta space-y-4">
      <h2 id="pasos" className="font-semibold text-lg">{t("Paso a paso")}</h2>
      <div role="group" aria-label={t("Cómo ver los pasos")} className="flex flex-wrap gap-2">
        <button type="button" className="btn" aria-pressed={!uno} onClick={() => { detener(); setVista("todos"); }}>{t("Todos los pasos")}</button>
        <button type="button" className="btn" aria-pressed={uno} onClick={() => { detener(); setVista("uno"); }}>{t("Un paso a la vez")}</button>
      </div>
      {uno ? (
        <div className="space-y-4">
          <div ref={texto} tabIndex={-1} className="outline-none space-y-2">
            <p className="font-bold text-primary text-lg">{t("Paso {a} de {b}", { a: i + 1, b: n })}</p>
            <p className="text-xl leading-relaxed">{guide.steps[i]}</p>
            {i === n - 1 && <p className="text-muted-foreground">{t("Este es el último paso.")}</p>}
          </div>
          <Escuchar id={`paso-${guide.id}-${i}`} que={t("Paso {a} de {b}", { a: i + 1, b: n })} partes={guide.steps[i]} />
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className="btn justify-center" disabled={i === 0} onClick={() => ir(i - 1)}><ArrowLeft className="h-5 w-5" aria-hidden="true" /> {t("Anterior")}</button>
            {i < n - 1
              ? <button type="button" className="btn primario justify-center" onClick={() => ir(i + 1)}>{t("Siguiente")} <ArrowRight className="h-5 w-5" aria-hidden="true" /></button>
              : <button type="button" className="btn justify-center" onClick={() => ir(0)}>{t("Volver al paso 1")}</button>}
          </div>
          <p className="text-muted-foreground">{t("La app recuerda en qué paso quedaste.")}</p>
        </div>
      ) : (
        <>
          <Escuchar id={`pasos-${guide.id}`} que={t("Paso a paso")} partes={guide.steps.map((p, k) => `${t("Paso {a} de {b}", { a: k + 1, b: n })}. ${p}`)} />
          <ol className="space-y-4">
            {guide.steps.map((p, k) => (
              <li key={k} className="flex gap-3">
                <span aria-hidden="true" className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">{k + 1}</span>
                <p className="leading-relaxed max-w-prose">{p}</p>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}
