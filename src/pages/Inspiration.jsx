import React, { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { reducirFoto, leerLista, guardarLista } from "@/lib/fotos";
import { t, fecha } from "@/lib/i18n";
import Ventana from "@/components/Ventana";
import Borrar from "@/components/Borrar";

const CLAVE = "remiendos-inspiration";
const TAGS = ["Transformar", "Parche", "Teñir", "Recortar", "Remendar", "Otro"]; // se guardan en español y se muestran traducidas

export default function Inspiration() {
  const [ideas, setIdeas] = useState(() => leerLista(CLAVE));
  const [form, setForm] = useState(null); // { id?, note, tag, image }
  const [grande, setGrande] = useState(null);
  const [aviso, setAviso] = useState("");
  const input = useRef(null);
  const nueva = useRef(null);
  const guardar = (v) => {
    if (!guardarLista(CLAVE, v)) { setAviso(t("No hay espacio para guardar esta foto. Borra otras fotos e inténtalo de nuevo.")); return false; }
    setIdeas(v); setAviso(""); return true;
  };
  const elegir = async (e) => {
    const f = e.target.files[0]; e.target.value = "";
    if (!f) return;
    const image = await reducirFoto(f);
    if (image) { setForm((p) => ({ ...p, image })); setAviso(""); } else setAviso(t("No se pudo abrir esa imagen."));
  };
  const cerrar = () => { setForm(null); setTimeout(() => nueva.current?.focus()); };
  const enviar = (e) => {
    e.preventDefault();
    const note = form.note.trim();
    if (!note && !form.image) { setAviso(t("Para guardar, escribe una idea o elige una foto.")); return; }
    const datos = { note, tag: form.tag, image: form.image };
    const ok = guardar(form.id ? ideas.map((x) => (x.id === form.id ? { ...x, ...datos } : x)) : [{ id: Date.now(), date: new Date().toISOString(), ...datos }, ...ideas]);
    if (ok) cerrar();
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="font-heading text-2xl font-bold">{t("Tablero de ideas")}</h1>
        <p>{t("Guarda ideas y fotos de prendas que quieres reciclar más adelante.")}</p>
        {!form && <button ref={nueva} type="button" className="btn primario" onClick={() => { setAviso(""); setForm({ note: "", tag: "", image: null }); }}><Plus className="h-5 w-5" aria-hidden="true" /> {t("Nueva idea")}</button>}
      </div>

      {form && (
        <form onSubmit={enviar} className="tarjeta space-y-4">
          <h2 className="font-semibold text-lg">{t(form.id ? "Editar" : "Nueva idea")}</h2>
          <label className="block font-medium">{t("Tu idea")}
            <textarea autoFocus rows={3} value={form.note} placeholder={t("Ejemplo: convertir este jean en bolso")} onChange={(e) => setForm({ ...form, note: e.target.value })} className="campo mt-1" />
          </label>
          <div role="group" aria-label={t("Foto (opcional)")} className="space-y-2">
            <p className="font-medium">{t("Foto (opcional)")}</p>
            {form.image && <img src={form.image} alt={t("Foto elegida")} className="max-h-48 rounded-xl" />}
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn" onClick={() => input.current?.click()}>{t("Elegir foto")}</button>
              {form.image && <button type="button" className="btn" onClick={() => setForm({ ...form, image: null })}>{t("Quitar foto")}</button>}
            </div>
            <input ref={input} type="file" accept="image/*" className="hidden" aria-label={t("Elegir foto")} onChange={elegir} />
          </div>
          <div role="group" aria-label={t("Etiqueta (opcional)")} className="space-y-2">
            <p className="font-medium">{t("Etiqueta (opcional)")}</p>
            <div className="flex flex-wrap gap-2">
              {TAGS.map((x) => <button key={x} type="button" className="btn" aria-pressed={form.tag === x} onClick={() => setForm({ ...form, tag: form.tag === x ? "" : x })}>{t(x)}</button>)}
            </div>
          </div>
          <p role="alert">{aviso}</p>
          <div className="flex flex-wrap gap-2">
            <button type="submit" className="btn primario">{t("Guardar idea")}</button>
            <button type="button" className="btn" onClick={() => { setAviso(""); cerrar(); }}>{t("Cancelar")}</button>
          </div>
        </form>
      )}

      {ideas.length === 0 && !form && <p>{t("Aún no tienes ideas guardadas. Pulsa «Nueva idea» para empezar.")}</p>}

      <ul className="grid gap-3 sm:grid-cols-2">
        {ideas.map((x) => {
          const n = x.note || t("sin texto");
          return (
            <li key={x.id} className="tarjeta space-y-2">
              {x.image && <button type="button" className="block w-full rounded-xl overflow-hidden border-2 border-border hover:border-primary" aria-label={`${t("Ver foto en grande")}: ${n}`} onClick={() => setGrande(x)}><img src={x.image} alt="" className="w-full aspect-video object-cover" /></button>}
              {x.note && <p className="whitespace-pre-wrap">{x.note}</p>}
              {x.tag && <p><strong>{t("Etiqueta")}:</strong> {t(x.tag)}</p>}
              <p className="text-muted-foreground">{fecha(x.date)}</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn" aria-label={`${t("Editar")}: ${n}`} onClick={() => { setAviso(""); setForm({ id: x.id, note: x.note, tag: x.tag, image: x.image }); window.scrollTo(0, 0); }}>{t("Editar")}</button>
                <Borrar nombre={`${t("Borrar")}: ${n}`} onConfirm={() => guardar(ideas.filter((i) => i.id !== x.id))} />
              </div>
            </li>
          );
        })}
      </ul>
      {grande && <Ventana titulo={grande.note || t("Tu idea")} onClose={() => setGrande(null)}><img src={grande.image} alt={t("Foto de la idea: {x}", { x: grande.note || t("sin texto") })} className="w-full rounded-xl object-contain max-h-[70vh]" /></Ventana>}
    </div>
  );
}
