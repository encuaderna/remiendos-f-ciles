import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import { GUIDES, LEVELS, LEARNING_PATHS } from "@/lib/guides-data";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { t } from "@/lib/i18n";
import Barra from "@/components/Barra";
import Borrar from "@/components/Borrar";
import Nivel from "@/components/Nivel";

const ETIQUETAS = ["Me faltó práctica", "Me quedó bien", "Quiero repetir"]; // se guardan en español y se muestran traducidas

function siguienteMeta(completed) {
  for (const ruta of LEARNING_PATHS) {
    const n = ruta.guideIds.filter((id) => !completed.includes(id)).length;
    if (n) return { ruta, n };
  }
  return null;
}

export default function Progress() {
  const [completed, setCompleted] = useLocalStorage("remiendos-completed", []);
  const [notes, setNotes] = useLocalStorage("remiendos-notes", {});
  const [favorites] = useLocalStorage("remiendos-favorites", []);
  const [last] = useLocalStorage("remiendos-last-visited", null);
  const [edit, setEdit] = useState(null); // { id, text, tag }
  const [solo, setSolo] = useState("todas");

  // Las notas antiguas eran solo texto
  const notaDe = (id) => (typeof notes[id] === "string" ? { text: notes[id], tag: "" } : notes[id]);
  const ultima = GUIDES.find((g) => g.id === last);
  const meta = siguienteMeta(completed);
  const favs = GUIDES.filter((g) => favorites.includes(g.id));
  const lista = solo === "favoritas" ? favs : GUIDES;
  const marcar = (id) => setCompleted((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const quitar = (id) => setNotes((p) => { const { [id]: _, ...resto } = p; return resto; });
  const guardar = (e) => {
    e.preventDefault();
    if (edit.text.trim() || edit.tag) setNotes((p) => ({ ...p, [edit.id]: { text: edit.text.trim(), tag: edit.tag } })); else quitar(edit.id);
    setEdit(null);
  };
  const bajar = async () => (await import("@/lib/pdf-progreso")).descargarProgreso(completed, notaDe);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="font-heading text-2xl font-bold">{t("Mi progreso y mis notas")}</h1>
        <p>{t("Marca las guías que completaste y anota lo que quieras recordar. Todo se guarda en tu navegador.")}</p>
        <button type="button" className="btn" onClick={bajar}><Download className="h-5 w-5" aria-hidden="true" /> {t("Descargar PDF")}</button>
      </div>

      {ultima && (
        <div className="tarjeta border-primary">
          <p className="font-medium">{t("Continuar donde quedaste")}</p>
          <Link to={`/guias/${ultima.id}`} className="flex items-center min-h-[48px] font-semibold text-lg underline underline-offset-4">{ultima.title}</Link>
        </div>
      )}

      <section className="tarjeta space-y-4" aria-label={t("Progreso general")}>
        <Barra titulo={t("Progreso general")} hechas={completed.length} total={GUIDES.length} />
        {!meta && completed.length >= GUIDES.length && <p className="font-medium">{t("Completaste todas las guías.")}</p>}
        <div className="accesorio space-y-3">
          <h2 className="font-semibold">{t("Por nivel")}</h2>
          {Object.keys(LEVELS).map((k) => {
            const g = GUIDES.filter((x) => x.level === k);
            return <Barra key={k} titulo={LEVELS[k].label} hechas={g.filter((x) => completed.includes(x.id)).length} total={g.length} />;
          })}
          {meta && <p><strong>{t("Siguiente meta")}.</strong> {t("Guías que faltan para terminar «{x}»: {n}", { x: meta.ruta.title, n: meta.n })}</p>}
        </div>
      </section>

      <div role="group" aria-label={t("Mostrar")} className="flex flex-wrap gap-2">
        <button type="button" className="btn" aria-pressed={solo === "todas"} onClick={() => setSolo("todas")}>{t("Todas las guías")}</button>
        <button type="button" className="btn" aria-pressed={solo === "favoritas"} onClick={() => setSolo("favoritas")}>{t("Mis favoritas ({n})", { n: favs.length })}</button>
      </div>

      {lista.length === 0 && <p>{t("Aún no tienes guías favoritas. Abre una guía y pulsa «Agregar a favoritas».")}</p>}
      <ul className="space-y-3">
        {lista.map((g) => {
          const nota = notaDe(g.id);
          return (
            <li key={g.id} className="tarjeta space-y-3">
              <h2 className="font-semibold text-lg"><Link to={`/guias/${g.id}`} className="inline-flex items-center min-h-[48px] underline underline-offset-4">{g.title}</Link></h2>
              <Nivel level={g.level} />
              <label className="flex items-center gap-3 min-h-[48px] cursor-pointer font-medium">
                <input type="checkbox" className="w-7 h-7 accent-primary flex-shrink-0" checked={completed.includes(g.id)} onChange={() => marcar(g.id)} aria-label={t("Completada: {x}", { x: g.title })} />
                <span aria-hidden="true">{t("Completada")}</span>
              </label>
              {edit?.id === g.id ? (
                <form onSubmit={guardar} className="space-y-3">
                  <textarea autoFocus rows={3} aria-label={t("Nota para: {x}", { x: g.title })} placeholder={t("Escribe tu nota aquí")} value={edit.text} onChange={(e) => setEdit({ ...edit, text: e.target.value })} className="campo" />
                  <div role="group" aria-label={t("Etiqueta (opcional)")} className="space-y-2">
                    <p className="font-medium">{t("Etiqueta (opcional)")}</p>
                    <div className="flex flex-wrap gap-2">{ETIQUETAS.map((x) => <button key={x} type="button" className="btn" aria-pressed={edit.tag === x} onClick={() => setEdit({ ...edit, tag: edit.tag === x ? "" : x })}>{t(x)}</button>)}</div>
                  </div>
                  <div className="flex flex-wrap gap-2"><button type="submit" className="btn primario">{t("Guardar")}</button><button type="button" className="btn" onClick={() => setEdit(null)}>{t("Cancelar")}</button></div>
                </form>
              ) : nota && (nota.text || nota.tag) ? (
                <div className="rounded-xl border border-border p-3 space-y-2">
                  {nota.tag && <p><strong>{t("Etiqueta")}:</strong> {t(nota.tag)}</p>}
                  {nota.text && <p className="whitespace-pre-wrap">{nota.text}</p>}
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className="btn" aria-label={`${t("Editar")}. ${t("Nota para: {x}", { x: g.title })}`} onClick={() => setEdit({ id: g.id, text: nota.text, tag: nota.tag || "" })}>{t("Editar")}</button>
                    <Borrar nombre={`${t("Borrar")}. ${t("Nota para: {x}", { x: g.title })}`} onConfirm={() => quitar(g.id)} />
                  </div>
                </div>
              ) : (
                <button type="button" className="btn" aria-label={`${t("Agregar nota")}: ${g.title}`} onClick={() => setEdit({ id: g.id, text: "", tag: "" })}>{t("Agregar nota")}</button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
