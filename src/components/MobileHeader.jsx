import React from "react";
import { Link } from "react-router-dom";
import { Settings } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import SelectorIdioma from "@/components/SelectorIdioma";
import Emoji from "@/components/Emoji";
import { nombreApp } from "@/lib/lectura";
import { t } from "@/lib/i18n";

export default function MobileHeader({ dark, setDark, siempre }) {
  return (
    <header className={`bg-card border-b border-border ${siempre ? "" : "md:hidden"}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 px-3 py-2">
        <Link to="/" className="flex items-center gap-2 min-h-[48px]">
          <Emoji className="text-xl">🧵</Emoji>
          <span className="font-heading font-bold text-foreground">{nombreApp()}</span>
        </Link>
        <div className="flex flex-wrap items-center gap-1">
          <SelectorIdioma />
          <ThemeToggle dark={dark} setDark={setDark} />
          <Link to="/ajustes" aria-label={t("Ajustes")} className="btn !px-3"><Settings className="h-5 w-5" aria-hidden="true" /></Link>
        </div>
      </div>
    </header>
  );
}
