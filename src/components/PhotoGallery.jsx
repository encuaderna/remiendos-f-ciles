import React, { useRef, useState } from "react";
import { Camera } from "lucide-react";
import { reducirFoto, leerLista, guardarLista } from "@/lib/fotos";
import { t, fecha } from "@/lib/i18n";
import Ventana from "@/components/Ventana";
import Borrar from "@/components/Borrar";

export default function PhotoGallery({ guideId }) {
  const clave = `remiendos-photos-${guideId}`;
  const [fotos, setFotos] = useState(() => leerLista(clave));
  const [abierta, setAbierta] = useState(null);
  const [aviso, setAviso] = useState("");
  const input = useRef(null);
  const guardar = (v) => {
    if (!guardarLista(clave, v)) { setAviso(t("No hay espacio para guardar esta foto. Borra otras fotos e inténtalo de nuevo.")); return false; }
    setFotos(v); return true;
  };
  const agregar = async (e) => {
    const archivos = Array.from(e.target.files);
    e.target.value = ""; setAviso("");
    let v = fotos;
    for (const f of archivos) {
      const dataUrl = await reducirFoto(f, 1000, 0.75);
      if (!dataUrl) { setAviso(t("No se pudo abrir esa imagen.")); continue; }
      const sig = [...v, { dataUrl, label: "", date: new Date().toISOString() }];
      if (!guardar(sig)) break;
      v = sig;
    }
  };
  const nombre = (f, i) => f.label || t("Foto {n}", { n: i + 1 });
  const foto = abierta === null ? null : fotos[abierta];

  return (
    <section aria-labelledby="fotos" className="tarjeta space-y-3">
      <h2 id="fotos" className="flex items-center gap-2 font-semibold text-lg"><Camera className="h-6 w-6 text-primary" aria-hidden="true" /> {t("Mis fotos del trabajo")}</h2>
      <p>{t("Puedes guardar fotos del antes y el después. Quedan solo en este dispositivo.")}</p>
      <button type="button" className="btn" onClick={() => input.current?.click()}>{t("Agregar foto")}</button>
      <input ref={input} type="file" accept="image/*" multiple className="hidden" aria-label={t("Agregar foto")} onChange={agregar} />
      <p role="alert">{aviso}</p>
      {fotos.length > 0 && (
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {fotos.map((f, i) => (
            <li key={i}><button type="button" onClick={() => setAbierta(i)} className="w-full text-left rounded-xl border-2 border-border overflow-hidden hover:border-primary">
              <img src={f.dataUrl} alt="" className="w-full aspect-square object-cover" />
              <span className="block p-2">{nombre(f, i)}<span className="block text-muted-foreground text-sm">{fecha(f.date)}</span></span>
            </button></li>
          ))}
        </ul>
      )}
      {foto && (
        <Ventana titulo={nombre(foto, abierta)} onClose={() => setAbierta(null)}>
          <div className="space-y-3">
            <img src={foto.dataUrl} alt={nombre(foto, abierta)} className="w-full rounded-xl object-contain max-h-[55vh]" />
            <label className="block font-medium">{t("Descripción de la foto")}
              <input type="text" value={foto.label} placeholder={t("Ejemplo: antes, después")} onChange={(e) => guardar(fotos.map((x, i) => (i === abierta ? { ...x, label: e.target.value } : x)))} className="campo mt-1" />
            </label>
            <Borrar texto={t("Borrar foto")} onConfirm={() => { const i = abierta; setAbierta(null); guardar(fotos.filter((_, k) => k !== i)); }} />
          </div>
        </Ventana>
      )}
    </section>
  );
}
