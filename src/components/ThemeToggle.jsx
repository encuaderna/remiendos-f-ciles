import React from "react";
import { Sun, Moon } from "lucide-react";
import { t } from "@/lib/i18n";

export default function ThemeToggle({ dark, setDark }) {
  return (
    <button type="button" className="btn !px-3" onClick={() => setDark(!dark)} aria-label={t(dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro")}>
      {dark ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
    </button>
  );
}
