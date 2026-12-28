import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Heart, Check, X } from "lucide-react";
import { GUIDES, LEVELS, LEARNING_PATHS } from "@/lib/guides-data";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { t } from "@/lib/i18n";
import Nivel from "@/components/Nivel";
import Emoji from "@/components/Emoji";

// Sin tildes ni mayúsculas, para que un error de ortografía no impida encontrar la guía.
const plano = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export default function Guides() {
  const [filtro, setFiltro] = useState("todos");
  const [busca, setBusca] = useState("");
  const [completed] = useLocalStorage("remiendos-completed", []);
  const [favorites] = useLocalStorage("remiendos-favorites", []);
  const palabras = plano(busca).split(/\s+/).filter(Boolean);
  const lista = GUIDES.filter((g) => {
    const texto = plano([g.title, g.when, ...g.materials].join(" "));
    return (filtro === "todos" || g.level === filtro) && palabras.every((p) => texto.includes(p));
  });
  const filtrando = palabras.length > 0 || filtro !== "todos";

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-heading text-2xl font-bold">{t("Guías paso a paso")}</h1>
        <p>{t("Elige una guía y aprende a tu ritmo. Cada una tiene pasos numerados.")}</p>
      </div>

      <div>
        <label htmlFor="buscar" className="block font-medium mb-1">{t("Buscar una guía")}</label>
        <div className="flex gap-2">
          <input id="buscar" type="text" inputMode="search" autoComplete="off" value={busca} onChange={(e) => setBusca(e.target.value)} className="campo flex-1 min-w-0" />
          {busca && <button type="button" onClick={() => setBusca("")} className="btn" aria-label={t("Limpiar búsqueda")}><X className="h-5 w-5" aria-hidden="true" /></button>}
        </div>
      </div>

      <div role="group" aria-label={t("Filtrar por nivel")} className="flex flex-wrap gap-2">
        {[["todos", t("Todas")], ...Object.entries(LEVELS).map(([k, v]) => [k, v.label])].map(([k, l]) => (
          <button key={k} type="button" aria-pressed={filtro === k} onClick={() => setFiltro(k)} className="btn">{l}</button>
        ))}
      </div>

      <p role="status" className={filtrando ? "font-medium" : "sr-only"}>{filtrando ? t("Resultados: {n}", { n: lista.length }) : ""}</p>

      <section aria-labelledby="todas" className="space-y-3">
        <h2 id="todas" className="font-semibold text-lg">{t("Todas las guías")}</h2>
        {lista.length === 0 && <p>{t("No hay guías con esa búsqueda. Prueba otra palabra o el filtro «Todas».")}</p>}
        <ul className="space-y-3">
          {lista.map((g) => (
            <li key={g.id}>
              <Link to={`/guias/${g.id}`} className="tarjeta flex items-center gap-4 hover:border-primary">
                <span className="flex-1 min-w-0 space-y-2">
                  <span className="block font-semibold text-lg">{g.title}</span>
                  <Nivel level={g.level} time={g.time} />
                  {(completed.includes(g.id) || favorites.includes(g.id)) && (
                    <span className="flex flex-wrap gap-3 font-medium">
                      {completed.includes(g.id) && <span className="flex items-center gap-1"><Check className="h-5 w-5 text-primary" aria-hidden="true" />{t("Completada")}</span>}
                      {favorites.includes(g.id) && <span className="flex items-center gap-1"><Heart className="h-5 w-5 text-primary fill-current" aria-hidden="true" />{t("Favorita")}</span>}
                    </span>
                  )}
                </span>
                <ChevronRight className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {!filtrando && (
        <section aria-labelledby="rutas" className="accesorio space-y-3">
          <h2 id="rutas" className="font-semibold text-lg">{t("Rutas de aprendizaje")}</h2>
          <div className="grid gap-3 lg:grid-cols-2">
            {LEARNING_PATHS.map((r) => (
              <div key={r.id} className="tarjeta space-y-2">
                <h3 className="font-semibold"><Emoji>{r.emoji} </Emoji>{r.title}</h3>
                <p>{r.description}</p>
                <ol>
                  {r.guideIds.map((id, i) => (
                    <li key={id}><Link to={`/guias/${id}`} className="flex items-center gap-2 min-h-[48px] underline underline-offset-4">
                      <span aria-hidden="true" className="w-6 text-right font-bold">{i + 1}.</span>
                      <span>{GUIDES.find((g) => g.id === id).title}{completed.includes(id) && ` (${t("completada")})`}</span>
                    </Link></li>
                  ))}
                </ol>
                <p className="text-muted-foreground">{t("{a} de {b} completadas", { a: r.guideIds.filter((id) => completed.includes(id)).length, b: r.guideIds.length })}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
