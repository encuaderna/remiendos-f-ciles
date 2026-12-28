import React, { useEffect, useRef, useState } from "react";
import { t } from "@/lib/i18n";

const PASOS = [
  { key: "level", q: "¿Cuál es tu nivel de costura?", op: [["nunca", "Nunca he cosido", "Empiezas desde cero."], ["basico", "Ya sé lo básico", "Conoces la aguja y el hilo."], ["experiencia", "Tengo experiencia", "Has cosido varias veces."]] },
  { key: "goal", q: "¿Qué quieres hacer?", op: [["arreglar", "Arreglar mi ropa", "Remendar, coser botones y costuras."], ["reciclar", "Reciclar prendas", "Transformar ropa vieja en algo nuevo."], ["aprender", "Aprender a coser", "Practicar las técnicas paso a paso."]] },
  { key: "time", q: "¿Cuánto tiempo tienes para practicar?", op: [["poco", "10–15 minutos", "Guías cortas."], ["medio", "30 minutos", "Guías de duración media."], ["mucho", "Más de 30 minutos", "También guías largas."]] },
];

export default function Onboarding({ onFinish, onSkip }) {
  const [paso, setPaso] = useState(0);
  const [resp, setResp] = useState({});
  const titulo = useRef(null);
  const primera = useRef(true);
  useEffect(() => { if (primera.current) primera.current = false; else titulo.current?.focus(); }, [paso]);
  const actual = PASOS[paso];
  const elegir = (v) => {
    const sig = { ...resp, [actual.key]: v };
    setResp(sig);
    if (paso < PASOS.length - 1) setPaso(paso + 1); else onFinish(sig);
  };
  return (
    <div className="max-w-md mx-auto space-y-6">
      <p>{t("Son 3 preguntas para sugerirte guías. Al elegir una respuesta, pasas a la siguiente. Puedes cambiarlas después.")}</p>
      <div>
        <p className="font-medium text-muted-foreground">{t("Pregunta {a} de {b}", { a: paso + 1, b: PASOS.length })}</p>
        <h1 ref={titulo} tabIndex={-1} className="font-heading text-2xl font-bold outline-none">{t(actual.q)}</h1>
      </div>
      <div className="space-y-3">
        {actual.op.map(([v, l, d]) => (
          <button key={v} type="button" onClick={() => elegir(v)} className="tarjeta w-full text-left border-2 hover:border-primary min-h-[64px]">
            <span className="block font-semibold">{t(l)}</span>
            <span className="block text-muted-foreground">{t(d)}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {paso > 0 && <button type="button" className="btn" onClick={() => setPaso(paso - 1)}>{t("Volver a la pregunta anterior")}</button>}
        <button type="button" className="btn" onClick={onSkip}>{t("Saltar las preguntas")}</button>
      </div>
    </div>
  );
}
