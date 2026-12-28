import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Recycle, ClipboardCheck, Wrench, ChevronRight, Settings, Check } from "lucide-react";
import { GUIDES } from "@/lib/guides-data";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { nombreApp } from "@/lib/lectura";
import { t } from "@/lib/i18n";
import Onboarding from "@/components/Onboarding";
import Emoji from "@/components/Emoji";
import Barra from "@/components/Barra";

const SECCIONES = [
  ["/guias", "Guías paso a paso", "Aprende a remendar y arreglar", BookOpen],
  ["/herramientas", "Herramientas y materiales", "Lo básico que necesitas en casa", Wrench],
  ["/reciclaje", "Reciclaje textil", "Usa de nuevo tu ropa vieja", Recycle],
  ["/progreso", "Mi progreso y mis notas", "Marca lo que aprendiste", ClipboardCheck],
  ["/ajustes", "Ajustes de lectura y apoyo", "Letra, contraste, voz y modos para dislexia, TDAH, TEA y baja visión", Settings],
];

function recomendar(perfil) {
  if (!perfil) return [];
  const { level, goal, time } = perfil;
  if (goal === "reciclar") return ["parche", "elastico", "deshacer-chaleco", "transformar-ropa"];
  if (level === "nunca" || time === "poco") return ["boton", "costura-abierta", "parche", "basta"];
  if (level === "experiencia") return ["punto-corrido", "elastico", "deshacer-chaleco", "transformar-ropa"];
  return ["boton", "parche", "costura-abierta", "basta"];
}

export default function Home() {
  const [completed] = useLocalStorage("remiendos-completed", []);
  const [perfil, setPerfil] = useLocalStorage("remiendos-profile", null);
  const [listo, setListo] = useLocalStorage("remiendos-onboarding-done", false);

  if (!listo) return <Onboarding onFinish={(r) => { setPerfil(r); setListo(true); }} onSkip={() => setListo(true)} />;

  const ruta = recomendar(perfil).map((id) => GUIDES.find((g) => g.id === id)).filter(Boolean);

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <Emoji className="text-5xl block">🧵</Emoji>
        <h1 className="font-heading text-2xl md:text-3xl font-bold">{nombreApp()}</h1>
        <p className="text-lg max-w-prose">{t("Aprende a remendar, arreglar y reciclar tu ropa en casa. Sin experiencia previa, paso a paso.")}</p>
      </section>

      {completed.length > 0 && <section className="tarjeta"><Barra titulo={t("Tu progreso")} hechas={completed.length} total={GUIDES.length} /></section>}

      {ruta.length > 0 && (
        <section aria-labelledby="ruta" className="space-y-3">
          <h2 id="ruta" className="font-semibold text-lg">{t("Tu ruta recomendada")}</h2>
          <ol className="space-y-2">
            {ruta.map((g, i) => {
              const hecha = completed.includes(g.id);
              return (
                <li key={g.id}>
                  <Link to={`/guias/${g.id}`} className="tarjeta !p-3 flex flex-wrap items-center gap-3 hover:border-primary">
                    <span aria-hidden="true" className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">{hecha ? <Check className="h-5 w-5" /> : i + 1}</span>
                    <span className="flex-1 min-w-[8rem] font-medium">{g.title}{hecha && <span className="text-muted-foreground"> ({t("completada")})</span>}</span>
                    <span className="text-muted-foreground">{g.time}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <button type="button" className="btn" onClick={() => { setListo(false); setPerfil(null); }}>{t("Cambiar mis respuestas")}</button>
        </section>
      )}

      <section aria-label={t("Secciones")} className="space-y-3">
        {SECCIONES.map(([path, label, desc, Icon]) => (
          <Link key={path} to={path} className="tarjeta flex items-center gap-4 hover:border-primary">
            <Icon className="h-7 w-7 text-primary flex-shrink-0" aria-hidden="true" />
            <span className="flex-1 min-w-0">
              <span className="block font-semibold">{t(label)}</span>
              <span className="block text-muted-foreground">{t(desc)}</span>
            </span>
            <ChevronRight className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
          </Link>
        ))}
      </section>

      <p className="accesorio tarjeta"><strong>{t("Consejo")}:</strong> {t("Agrega esta app a tu pantalla de inicio para abrirla rápido, también sin internet. Tu progreso y tus notas se guardan en tu dispositivo.")}</p>
    </div>
  );
}
