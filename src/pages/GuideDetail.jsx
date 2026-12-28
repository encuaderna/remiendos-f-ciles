import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Check, AlertTriangle, Lightbulb, Package, Share2, Heart } from "lucide-react";
import { GUIDES } from "@/lib/guides-data";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { nombreApp } from "@/lib/lectura";
import { t } from "@/lib/i18n";
import PhotoGallery from "@/components/PhotoGallery";
import Pasos from "@/components/Pasos";
import Nivel from "@/components/Nivel";
import Escuchar from "@/components/Escuchar";

function Lista({ titulo, Icon, items, id }) {
  return (
    <section aria-labelledby={id} className="tarjeta space-y-3">
      <h2 id={id} className="flex items-center gap-2 font-semibold text-lg"><Icon className="h-6 w-6 text-primary" aria-hidden="true" /> {titulo}</h2>
      <ul className="list-disc pl-6 space-y-2 max-w-prose">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
      <Escuchar id={id} que={titulo} partes={items} />
    </section>
  );
}

export default function GuideDetail() {
  const { id } = useParams();
  const guide = GUIDES.find((g) => g.id === id);
  const [completed, setCompleted] = useLocalStorage("remiendos-completed", []);
  const [favorites, setFavorites] = useLocalStorage("remiendos-favorites", []);
  const [, setLast] = useLocalStorage("remiendos-last-visited", null);
  const [aviso, setAviso] = useState("");
  const [avisoLink, setAvisoLink] = useState("");

  useEffect(() => { if (guide) setLast(guide.id); setAviso(""); setAvisoLink(""); }, [id]);

  if (!guide) return (
    <div className="space-y-4"><h1 className="font-heading text-2xl font-bold">{t("Guía no encontrada")}</h1><Link to="/guias" className="btn">{t("Volver a las guías")}</Link></div>
  );

  const hecha = completed.includes(guide.id);
  const fav = favorites.includes(guide.id);
  const alternar = (set) => set((p) => (p.includes(guide.id) ? p.filter((x) => x !== guide.id) : [...p, guide.id]));

  const copiar = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setAvisoLink(t("Enlace copiado")); }
    catch { setAvisoLink(t("No se pudo copiar. Copia la dirección desde el navegador.")); }
  };
  const compartir = async () => {
    const texto = hecha ? t("Aprendí a hacer esto con {app}: {x}", { app: nombreApp(), x: guide.title }) : `${guide.title} · ${nombreApp()}`;
    try { await navigator.share({ title: guide.title, text: texto, url: window.location.href }); } catch { /* la persona canceló */ }
  };
  const antes = GUIDES.find((g) => g.id === guide.easier);
  const despues = GUIDES.find((g) => g.id === guide.next);

  return (
    <div className="space-y-6">
      <Link to="/guias" className="btn"><ArrowLeft className="h-5 w-5" aria-hidden="true" /> {t("Volver a las guías")}</Link>
      <div className="space-y-3">
        <h1 className="font-heading text-2xl md:text-3xl font-bold">{guide.title}</h1>
        <Nivel level={guide.level} time={guide.time} />
      </div>

      <section aria-labelledby="cuando" className="tarjeta space-y-2">
        <h2 id="cuando" className="font-semibold text-lg">{t("¿Cuándo usar esta técnica?")}</h2>
        <p className="max-w-prose">{guide.when}</p>
        <Escuchar id="cuando" que={t("¿Cuándo usar esta técnica?")} partes={guide.when} />
      </section>

      <Lista id="materiales" titulo={t("Materiales necesarios")} Icon={Package} items={guide.materials} />
      <Pasos key={guide.id} guide={guide} />
      <Lista id="errores" titulo={t("Errores comunes")} Icon={AlertTriangle} items={guide.mistakes} />
      <Lista id="consejos" titulo={t("Consejos útiles")} Icon={Lightbulb} items={guide.tips} />

      <div className="space-y-2">
        <button type="button" className={`btn w-full justify-center text-lg ${hecha ? "" : "primario"}`}
          onClick={() => { alternar(setCompleted); setAviso(hecha ? "" : t("Guía completada. Quedó guardada en tu progreso.")); }}>
          <Check className="h-6 w-6" aria-hidden="true" /> {t(hecha ? "Quitar la marca de completada" : "Marcar como completada")}
        </button>
        <p role="status" className="font-medium">{aviso}</p>
      </div>

      <div className="accesorio space-y-6">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn" aria-pressed={fav} onClick={() => alternar(setFavorites)}><Heart className={`h-5 w-5 ${fav ? "fill-current" : ""}`} aria-hidden="true" /> {t(fav ? "En favoritas" : "Agregar a favoritas")}</button>
            {navigator.share && <button type="button" className="btn" onClick={compartir}><Share2 className="h-5 w-5" aria-hidden="true" /> {t("Compartir")}</button>}
            <button type="button" className="btn" onClick={copiar}>{t("Copiar enlace")}</button>
          </div>
          <p role="status">{avisoLink}</p>
        </div>
        <PhotoGallery key={guide.id} guideId={guide.id} />
        {[[antes, "Si te resultó difícil, prueba antes:"], [despues, "Para seguir aprendiendo:"]].map(([g, txt]) => g && (
          <div key={txt} className="tarjeta">
            <p>{t(txt)}</p>
            <Link to={`/guias/${g.id}`} className="flex items-center min-h-[48px] font-semibold underline underline-offset-4">{g.title} ({g.time})</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
