import React from "react";
import { Clock } from "lucide-react";
import { LEVELS } from "@/lib/guides-data";
import { t } from "@/lib/i18n";
import Emoji from "@/components/Emoji";

const colores = {
  basico: "bg-emerald-100 text-emerald-950 dark:bg-emerald-950 dark:text-emerald-100",
  intermedio: "bg-amber-100 text-amber-950 dark:bg-amber-950 dark:text-amber-100",
  avanzado: "bg-rose-100 text-rose-950 dark:bg-rose-950 dark:text-rose-100",
};
const num = { basico: 1, intermedio: 2, avanzado: 3 };

export default function Nivel({ level, time }) {
  return (
    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
      <span className={`font-medium px-2 py-0.5 rounded-full border border-current ${colores[level]}`}>
        <Emoji>{LEVELS[level].emoji} </Emoji>{LEVELS[level].label}
      </span>
      {time && <><span className="flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden="true" /> {time}</span>
      <span>{t("Dificultad {n} de 3", { n: num[level] })}</span></>}
    </span>
  );
}
