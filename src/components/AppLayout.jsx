import React, { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import SideNav from "@/components/SideNav";
import MobileHeader from "@/components/MobileHeader";
import { useTema } from "@/lib/tema";
import { useLectura, cambiarLectura, idioma, nombreApp } from "@/lib/lectura";
import { detener } from "@/lib/voz";
import { t } from "@/lib/i18n";

export default function AppLayout() {
  const { dark, setDark } = useTema();
  const { enfoque } = useLectura();
  const { pathname } = useLocation();
  const main = useRef(null);
  const primera = useRef(true);
  const lang = idioma();

  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);

  // Título de la pestaña según la página y el idioma
  useEffect(() => {
    const h1 = main.current?.querySelector("h1")?.textContent;
    document.title = h1 && h1 !== nombreApp() ? `${h1} · ${nombreApp()}` : nombreApp();
  }, [pathname, lang]);

  // Al cambiar de página se detiene la voz y el lector de pantalla parte desde el título
  useEffect(() => {
    detener();
    if (primera.current) { primera.current = false; return; }
    const h1 = main.current?.querySelector("h1");
    if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
  }, [pathname]);
  useEffect(() => { detener(); }, [lang]);

  return (
    <div className="min-h-screen bg-background">
      <a href="#contenido" className="saltar" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>{t("Saltar al contenido")}</a>
      {!enfoque && <SideNav dark={dark} setDark={setDark} />}
      <MobileHeader dark={dark} setDark={setDark} siempre={enfoque} />
      <main ref={main} id="contenido" tabIndex={-1} className={`outline-none ${enfoque ? "pb-8" : "md:ml-64 pb-40 md:pb-8"}`}>
        <div className="max-w-3xl mx-auto px-4 py-6 md:py-10">
          {enfoque && (
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6 rounded-xl border-2 border-primary p-3">
              <p className="font-medium">{t("Modo enfoque activo")}</p>
              <button type="button" className="btn" onClick={() => cambiarLectura("enfoque", false)}>{t("Salir del enfoque")}</button>
            </div>
          )}
          <Outlet />
        </div>
      </main>
      {!enfoque && <BottomNav />}
    </div>
  );
}
