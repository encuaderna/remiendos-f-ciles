import { useEffect, useState } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";

// Sigue al dispositivo hasta que la persona elige claro u oscuro.
export function useTema() {
  const [guardada, setPref] = useLocalStorage("remiendos-dark", "system");
  const pref = guardada === true ? "dark" : guardada === false ? "light" : guardada;
  const [sistema, setSistema] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const f = (e) => setSistema(e.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  const dark = pref === "system" ? sistema : pref === "dark";
  return { pref, setPref, dark, setDark: (v) => setPref(v ? "dark" : "light") };
}
