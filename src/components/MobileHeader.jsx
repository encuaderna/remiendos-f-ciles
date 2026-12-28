import React from "react";
import { Link } from "react-router-dom";
import { Settings } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

export default function MobileHeader({ dark, setDark }) {
  return (
    <header className="md:hidden sticky top-0 z-40 bg-card/90 backdrop-blur border-b border-border">
      <div className="flex items-center justify-between px-4 h-14">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl">🧵</span>
          <span className="font-heading font-bold text-base text-foreground">Remiendos Fáciles</span>
        </Link>
        <div className="flex items-center gap-1">
          <ThemeToggle dark={dark} setDark={setDark} />
          <Link to="/ajustes" aria-label="Ajustes" className="w-11 h-11 rounded-full inline-flex items-center justify-center hover:bg-accent">
            <Settings className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}