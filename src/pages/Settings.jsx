import React, { useState } from "react";
import AjustesLectura, { Opciones } from "@/components/AjustesLectura";
import SelectorIdioma from "@/components/SelectorIdioma";
import Borrar from "@/components/Borrar";
import { avisarCambio } from "@/lib/useLocalStorage";
import { useTema } from "@/lib/tema";
import { nombreApp } from "@/lib/lectura";
import { t } from "@/lib/i18n";

export default function Settings() {
  const { pref, setPref } = useTema();
  const [borrado, setBorrado] = useState(false);
  const borrar = () => {
    // Incluye las fotos de cada guía. Conserva idioma, lectura y color.
    Object.keys(localStorage).filter((k) => k.startsWith("remiendos-") && k !== "remiendos-dark").forEach((k) => localStorage.removeItem(k));
    avisarCambio();
    setBorrado(true);
  };
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-heading text-2xl font-bold">{t("Ajustes")}</h1>
        <p>{t("Idioma, lectura, apoyos y tus datos.")}</p>
      </div>
      <section aria-labelledby="idioma" className="tarjeta space-y-3"><h2 id="idioma" className="font-semibold text-lg">{t("Idioma")}</h2><SelectorIdioma largo /></section>
      <section className="tarjeta"><Opciones titulo={t("Color de la app")} valor={pref} onChange={setPref} opciones={[["system", t("Como el dispositivo")], ["light", t("Claro")], ["dark", t("Oscuro")]]} /></section>
      <AjustesLectura />
      <section aria-labelledby="datos" className="tarjeta space-y-3">
        <h2 id="datos" className="font-semibold text-lg">{t("Mis datos")}</h2>
        <p>{t("Tu progreso, notas, favoritas, fotos e ideas se guardan solo en este dispositivo. La app no los envía a ninguna parte.")}</p>
        <Borrar texto={t("Borrar todos mis datos")} aviso={t("Se borrarán tu progreso, notas, favoritas, fotos e ideas. No se puede deshacer.")} si={t("Sí, borrar todo")} onConfirm={borrar} />
        <p role="status" className="font-medium">{borrado ? t("Tus datos fueron borrados.") : ""}</p>
      </section>
      <section aria-labelledby="sobre" className="tarjeta space-y-2">
        <h2 id="sobre" className="font-semibold text-lg">{t("Sobre la app")}</h2>
        <p>{nombreApp()}</p>
        <a className="inline-flex items-center min-h-[48px] underline underline-offset-4" href="https://encuaderna.github.io/taller-apps/">{t("Más apps del taller")}</a>
      </section>
    </div>
  );
}
