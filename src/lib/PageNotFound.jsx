import React from "react";
import { Link } from "react-router-dom";
import { t } from "@/lib/i18n";

export default function PageNotFound() {
  return (
    <main className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="font-heading text-2xl font-bold">{t("Página no encontrada")}</h1>
      <p>{t("Esa dirección no existe en esta app.")}</p>
      <Link to="/" className="btn">{t("Ir al inicio")}</Link>
    </main>
  );
}
