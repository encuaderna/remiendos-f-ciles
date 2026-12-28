import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Trash2, ChevronRight, Heart, ArrowRight, Trophy, Download } from "lucide-react";
import { GUIDES, LEVELS, LEARNING_PATHS } from "@/lib/guides-data";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { jsPDF } from "jspdf";

const NOTE_TAGS = ["Me faltó práctica", "Me quedó bien", "Quiero repetir"];

const levelColors = {
  basico: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  intermedio: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  avanzado: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
};

const byLevel = (level) => GUIDES.filter((g) => g.level === level);

function getNextMilestone(completed) {
  for (const path of LEARNING_PATHS) {
    const remaining = path.guideIds.filter((id) => !completed.includes(id));
    if (remaining.length === 0) continue; // already unlocked
    const done = path.guideIds.filter((id) => completed.includes(id)).length;
    if (done === 0 && remaining.length === path.guideIds.length) {
      // Haven't started this path yet — show only if close in terms of required level
      const neededLevels = [...new Set(remaining.map((id) => GUIDES.find((g) => g.id === id)?.level))];
      const basicNeeded = neededLevels.includes("basico");
      if (!basicNeeded) continue;
    }
    const neededCount = remaining.length;
    // Find the level of the next guide needed
    const nextGuide = GUIDES.find((g) => g.id === remaining[0]);
    const levelLabel = nextGuide ? LEVELS[nextGuide.level]?.label : "";
    return { path, neededCount, levelLabel };
  }
  return null;
}

export default function Progress() {
  const [completed, setCompleted] = useLocalStorage("remiendos-completed", []);
  const [notes, setNotes] = useLocalStorage("remiendos-notes", {});
  const [favorites] = useLocalStorage("remiendos-favorites", []);
  const [lastVisited] = useLocalStorage("remiendos-last-visited", null);
  const [editingNote, setEditingNote] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [noteTag, setNoteTag] = useState("");
  const [activeTab, setActiveTab] = useState("todas"); // "todas" | "favoritas"

  const total = GUIDES.length;
  const done = completed.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const lastGuide = lastVisited ? GUIDES.find((g) => g.id === lastVisited) : null;
  const nextMilestone = done < total ? getNextMilestone(completed) : null;
  const favGuides = GUIDES.filter((g) => favorites.includes(g.id));
  const displayGuides = activeTab === "favoritas" ? favGuides : GUIDES;

  const toggleGuide = (id) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const startNote = (id) => {
    setEditingNote(id);
    const existing = notes[id] || {};
    setNoteText(existing.text || "");
    setNoteTag(existing.tag || "");
  };

  const saveNote = (id) => {
    setNotes((prev) => {
      const updated = { ...prev };
      if (noteText.trim()) {
        updated[id] = { text: noteText.trim(), tag: noteTag };
      } else {
        delete updated[id];
      }
      return updated;
    });
    setEditingNote(null);
    setNoteText("");
    setNoteTag("");
  };

  const deleteNote = (id) => {
    setNotes((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
    if (editingNote === id) {
      setEditingNote(null);
      setNoteText("");
      setNoteTag("");
    }
  };

  const levels = ["basico", "intermedio", "avanzado"];

  const exportPDF = () => {
    const doc = new jsPDF();
    const pageW = doc.internal.pageSize.getWidth();
    const margin = 16;
    const maxW = pageW - margin * 2;
    let y = 20;

    const addLine = (text, opts = {}) => {
      const { size = 11, bold = false, color = [40, 54, 24], indent = 0 } = opts;
      doc.setFontSize(size);
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setTextColor(...color);
      const lines = doc.splitTextToSize(text, maxW - indent);
      lines.forEach((line) => {
        if (y > 270) { doc.addPage(); y = 20; }
        doc.text(line, margin + indent, y);
        y += size * 0.45 + 2;
      });
    };

    const gap = (n = 4) => { y += n; };

    // Title
    addLine("Remiendos Fáciles — Mi progreso y notas", { size: 18, bold: true, color: [95, 141, 78] });
    addLine(`Exportado el ${new Date().toLocaleDateString("es-CL")}`, { size: 9, color: [120, 120, 120] });
    gap(6);

    // Summary
    addLine(`Progreso general: ${done} de ${total} guías (${pct}%)`, { size: 12, bold: true });
    gap(3);
    levels.forEach((level) => {
      const lg = byLevel(level);
      const ld = lg.filter((g) => completed.includes(g.id)).length;
      addLine(`${LEVELS[level].label}: ${ld}/${lg.length}`, { size: 10, indent: 4, color: [80, 80, 80] });
    });
    gap(8);

    // Guides with notes
    addLine("Guías completadas", { size: 13, bold: true });
    gap(3);
    const completedGuides = GUIDES.filter((g) => completed.includes(g.id));
    if (completedGuides.length === 0) {
      addLine("Todavía no completaste ninguna guía.", { size: 10, color: [140, 140, 140] });
    } else {
      completedGuides.forEach((guide) => {
        if (y > 265) { doc.addPage(); y = 20; }
        addLine(`✓  ${guide.title}`, { size: 11, bold: true });
        addLine(`${LEVELS[guide.level].label} · ${guide.time}`, { size: 9, indent: 6, color: [120, 120, 120] });
        const rawNote = notes[guide.id];
        const noteData = rawNote && typeof rawNote === "string" ? { text: rawNote, tag: "" } : rawNote;
        if (noteData?.text) {
          if (noteData.tag) addLine(`Etiqueta: ${noteData.tag}`, { size: 9, indent: 6, color: [95, 141, 78] });
          addLine(`Nota: ${noteData.text}`, { size: 10, indent: 6, color: [60, 60, 60] });
        }
        gap(4);
      });
    }

    // Pending guides with notes
    const pendingWithNotes = GUIDES.filter((g) => !completed.includes(g.id) && notes[g.id]?.text);
    if (pendingWithNotes.length > 0) {
      gap(4);
      addLine("Notas en guías pendientes", { size: 13, bold: true });
      gap(3);
      pendingWithNotes.forEach((guide) => {
        addLine(`○  ${guide.title}`, { size: 11, bold: true });
        const rawNote = notes[guide.id];
        const noteData = rawNote && typeof rawNote === "string" ? { text: rawNote, tag: "" } : rawNote;
        if (noteData?.tag) addLine(`Etiqueta: ${noteData.tag}`, { size: 9, indent: 6, color: [95, 141, 78] });
        addLine(`Nota: ${noteData.text}`, { size: 10, indent: 6, color: [60, 60, 60] });
        gap(4);
      });
    }

    doc.save(`remiendos-progreso-${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Mi progreso y mis notas</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Marca las guías que completaste y anota lo que quieras recordar. Todo se guarda en tu navegador.
          </p>
        </div>
        <button
          onClick={exportPDF}
          className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-card border border-border text-sm font-medium text-foreground hover:bg-accent transition-colors shadow-sm"
          aria-label="Exportar PDF"
        >
          <Download className="h-4 w-4 text-primary" />
          <span className="hidden sm:inline">Exportar PDF</span>
        </button>
      </div>

      {/* Progress overview */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-sm space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Progreso general</span>
            <span className="text-sm font-semibold text-primary">{done}/{total} guías ({pct}%)</span>
          </div>
          <div className="w-full bg-muted/50 rounded-full h-3">
            <div
              className="bg-primary h-3 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          {done === total && total > 0 && (
            <p className="text-sm text-primary mt-2 font-medium">🎉 ¡Completaste todas las guías! Eres un experto en remiendos.</p>
          )}
        </div>

        {/* By level bars */}
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Por nivel</p>
          <div className="space-y-2">
            {levels.map((level) => {
              const levelGuides = byLevel(level);
              const levelDone = levelGuides.filter((g) => completed.includes(g.id)).length;
              const levelPct = levelGuides.length > 0 ? Math.round((levelDone / levelGuides.length) * 100) : 0;
              const barColors = {
                basico: "bg-primary",
                intermedio: "bg-primary/70",
                avanzado: "bg-primary/40",
              };
              return (
                <div key={level} className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-24 flex-shrink-0">{LEVELS[level].emoji} {LEVELS[level].label}</span>
                  <div className="flex-1 bg-muted/50 rounded-full h-2">
                    <div className={`${barColors[level]} h-2 rounded-full transition-all duration-500`} style={{ width: `${levelPct}%` }} />
                  </div>
                  <span className="text-xs text-muted-foreground w-10 text-right">{levelDone}/{levelGuides.length}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Next milestone */}
      {nextMilestone && (
        <div className="flex items-start gap-3 bg-card rounded-2xl p-4 border border-border shadow-sm">
          <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
            <Trophy className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-0.5">Siguiente hito</p>
            <p className="text-sm text-foreground leading-snug">
              Completando{" "}
              <span className="font-semibold">
                {nextMilestone.neededCount} guía{nextMilestone.neededCount !== 1 ? "s" : ""}
                {nextMilestone.levelLabel ? ` de nivel ${nextMilestone.levelLabel}` : ""}
              </span>{" "}
              más desbloqueas la{" "}
              <Link to="/guias" className="font-semibold text-primary hover:underline">
                {nextMilestone.path.emoji} {nextMilestone.path.title}
              </Link>
              .
            </p>
          </div>
        </div>
      )}

      {/* Continue where you left off */}
      {lastGuide && (
        <div className="bg-primary/5 rounded-2xl p-4 border border-primary/20">
          <p className="text-xs font-semibold text-primary mb-2 uppercase tracking-wide">Continuar donde quedaste</p>
          <Link to={`/guias/${lastGuide.id}`} className="flex items-center justify-between group">
            <div>
              <p className="font-medium text-foreground text-sm">{lastGuide.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{lastGuide.time}</p>
            </div>
            <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-muted/40 rounded-xl">
        {[{ key: "todas", label: "Todas las guías" }, { key: "favoritas", label: `❤️ Mis favoritas (${favGuides.length})` }].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Guides list */}
      <div className="space-y-3">
        {displayGuides.length === 0 && activeTab === "favoritas" && (
          <div className="text-center py-10 space-y-2">
            <Heart className="h-8 w-8 text-zinc-300 dark:text-zinc-600 mx-auto" />
            <p className="text-sm text-muted-foreground">Aún no tienes guías favoritas.</p>
            <p className="text-xs text-muted-foreground">Toca el ❤️ en cualquier guía para agregarla.</p>
          </div>
        )}
        {displayGuides.map((guide) => {
          const isDone = completed.includes(guide.id);
          const isFav = favorites.includes(guide.id);
          const rawNote = notes[guide.id];
          // Support both old string format and new {text, tag} format
          const noteData = rawNote && typeof rawNote === "string" ? { text: rawNote, tag: "" } : rawNote;
          const hasNote = !!noteData?.text;
          const isEditing = editingNote === guide.id;

          return (
            <div
              key={guide.id}
              className="bg-card rounded-2xl p-4 border border-border shadow-sm"
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleGuide(guide.id)}
                  className={`flex-shrink-0 w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-colors mt-0.5 ${
                    isDone
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-border hover:border-primary"
                  }`}
                  aria-label={isDone ? "Desmarcar guía" : "Marcar como completada"}
                >
                  {isDone && <Check className="h-4 w-4" />}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${levelColors[guide.level]}`}>
                      {LEVELS[guide.level].label}
                    </span>
                    {isFav && <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />}
                  </div>
                  <div className="flex items-center justify-between">
                    <h3 className={`font-medium text-sm ${isDone ? "text-muted-foreground line-through" : "text-foreground"}`}>
                      {guide.title}
                    </h3>
                    <Link to={`/guias/${guide.id}`} aria-label={`Abrir guía: ${guide.title}`} className="text-primary hover:underline ml-2 flex-shrink-0 min-w-[44px] min-h-[44px] inline-flex items-center justify-center">
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Note */}
                  {isEditing ? (
                    <div className="mt-3 space-y-2">
                      <Textarea
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="Escribe tu nota aquí..."
                        className="text-sm min-h-[70px] rounded-xl"
                        autoFocus
                      />
                      {/* Quick tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {NOTE_TAGS.map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setNoteTag(noteTag === tag ? "" : tag)}
                            className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                              noteTag === tag
                                ? "bg-primary border-primary text-primary-foreground"
                                : "border-border text-muted-foreground hover:border-primary"
                            }`}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => saveNote(guide.id)} className="rounded-lg text-xs">
                          Guardar
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => setEditingNote(null)} className="rounded-lg text-xs">
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  ) : hasNote ? (
                    <div className="mt-2 bg-primary/5 rounded-xl p-3 border border-primary/20">
                      {noteData.tag && (
                        <span className="inline-block text-xs bg-primary/15 text-primary rounded-full px-2 py-0.5 mb-1">
                          {noteData.tag}
                        </span>
                      )}
                      <p className="text-sm text-foreground/80 whitespace-pre-wrap">{noteData.text || noteData}</p>
                      <div className="flex gap-2 mt-2">
                        <button onClick={() => startNote(guide.id)} className="text-xs text-primary hover:underline">Editar</button>
                        <button onClick={() => deleteNote(guide.id)} className="text-xs text-destructive hover:underline flex items-center gap-0.5">
                          <Trash2 className="h-3 w-3" /> Borrar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => startNote(guide.id)}
                      className="mt-1.5 text-xs text-primary hover:underline"
                    >
                      + Agregar nota
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}