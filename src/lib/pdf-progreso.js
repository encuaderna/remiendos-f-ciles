import { jsPDF } from "jspdf";
import { GUIDES, LEVELS } from "./guides-data";
import { nombreApp } from "./lectura";
import { t, fecha } from "./i18n";

export function descargarProgreso(completed, notaDe) {
  const doc = new jsPDF();
  const margen = 18, ancho = doc.internal.pageSize.getWidth() - margen * 2;
  let y = 22;
  const linea = (texto, { size = 12, bold = false, indent = 0 } = {}) => {
    doc.setFontSize(size); doc.setFont("helvetica", bold ? "bold" : "normal"); doc.setTextColor(20, 30, 12);
    doc.splitTextToSize(texto, ancho - indent).forEach((l) => {
      if (y > 275) { doc.addPage(); y = 22; }
      doc.text(l, margen + indent, y); y += size * 0.5 + 1.5;
    });
  };
  const nota = (g) => {
    const n = notaDe(g.id);
    if (n?.tag) linea(`${t("Etiqueta")}: ${t(n.tag)}`, { indent: 6 });
    if (n?.text) linea(`${t("Nota")}: ${n.text}`, { indent: 6 });
    y += 3;
  };
  doc.setProperties({ title: `${nombreApp()}: ${t("Mi progreso y mis notas")}` });
  linea(nombreApp(), { size: 18, bold: true });
  linea(t("Mi progreso y mis notas"), { size: 14, bold: true });
  linea(`${t("Fecha")}: ${fecha()}`); y += 5;
  linea(`${t("Progreso general")}: ${t("{a} de {b} guías", { a: completed.length, b: GUIDES.length })}`, { bold: true });
  Object.keys(LEVELS).forEach((k) => { const g = GUIDES.filter((x) => x.level === k); linea(`${LEVELS[k].label}: ${g.filter((x) => completed.includes(x.id)).length}/${g.length}`, { indent: 6 }); });
  y += 6;
  linea(t("Guías completadas"), { size: 14, bold: true });
  const hechas = GUIDES.filter((g) => completed.includes(g.id));
  if (!hechas.length) linea(t("Todavía no completas ninguna guía."));
  hechas.forEach((g) => { linea(g.title, { bold: true }); linea(`${LEVELS[g.level].label}, ${g.time}`, { indent: 6 }); nota(g); });
  const pend = GUIDES.filter((g) => !completed.includes(g.id) && notaDe(g.id)?.text);
  if (pend.length) { y += 5; linea(t("Notas en guías pendientes"), { size: 14, bold: true }); pend.forEach((g) => { linea(g.title, { bold: true }); nota(g); }); }
  doc.save(`${t("remiendos-progreso")}-${new Date().toISOString().slice(0, 10)}.pdf`);
}
