import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, BookOpen, Recycle, ClipboardCheck, Sparkles } from "lucide-react";
import { t } from "@/lib/i18n";

export default function BottomNav() {
  const { pathname } = useLocation();
  const items = [["/", "Inicio", Home], ["/guias", "Guías", BookOpen], ["/inspiracion", "Tablero", Sparkles], ["/reciclaje", "Reciclaje", Recycle], ["/progreso", "Progreso", ClipboardCheck]];
  return (
    <nav aria-label={t("Secciones")} className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t-2 border-border md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="flex flex-wrap justify-around p-1 gap-0.5">
        {items.map(([path, label, Icon]) => {
          const active = path === "/" ? pathname === "/" : pathname.startsWith(path);
          return (
            <Link key={path} to={path} aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center flex-auto min-h-[52px] px-1 py-1 rounded-xl border-2 text-foreground ${active ? "border-primary bg-primary/10 font-bold" : "border-transparent"}`}>
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs">{t(label)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
