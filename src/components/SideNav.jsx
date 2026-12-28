import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, BookOpen, Recycle, ClipboardCheck, Wrench, Sparkles, Settings } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import SelectorIdioma from "@/components/SelectorIdioma";
import Emoji from "@/components/Emoji";
import { nombreApp } from "@/lib/lectura";
import { t } from "@/lib/i18n";

export default function SideNav({ dark, setDark }) {
  const { pathname } = useLocation();
  const items = [
    ["/", "Inicio", Home], ["/herramientas", "Herramientas", Wrench], ["/guias", "Guías", BookOpen],
    ["/inspiracion", "Tablero de ideas", Sparkles], ["/reciclaje", "Reciclaje", Recycle],
    ["/progreso", "Progreso", ClipboardCheck], ["/ajustes", "Ajustes", Settings],
  ];
  return (
    <aside className="hidden md:flex flex-col w-64 fixed top-0 left-0 bottom-0 bg-card border-r border-border z-40 overflow-y-auto">
      <div className="p-5 border-b border-border">
        <Link to="/" className="flex items-center gap-2 min-h-[48px]">
          <Emoji className="text-2xl">🧵</Emoji>
          <span className="font-heading font-bold text-lg text-foreground">{nombreApp()}</span>
        </Link>
      </div>
      <nav aria-label={t("Secciones")} className="flex-1 py-4 px-3 space-y-1">
        {items.map(([path, label, Icon]) => {
          const active = path === "/" ? pathname === "/" : pathname.startsWith(path);
          return (
            <Link key={path} to={path} aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 px-3 py-2 min-h-[48px] rounded-xl border-2 text-foreground ${active ? "border-primary bg-primary/10 font-bold" : "border-transparent font-medium hover:bg-accent"}`}>
              <Icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" /> {t(label)}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-border flex flex-wrap gap-1">
        <SelectorIdioma /> <ThemeToggle dark={dark} setDark={setDark} />
      </div>
    </aside>
  );
}
