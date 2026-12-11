import React, { useMemo, useState } from "react";
import { diffLines, diffStats, splitDiff } from "./diff.js";

async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); } catch { /* clipboard unavailable */ }
}

export function DiffViewer({
  oldText,
  newText,
  mode = "unified",
  title,
}: {
  oldText: string;
  newText: string;
  mode?: "unified" | "split";
  title?: string;
}) {
  const [view, setView] = useState<"unified" | "split">(mode);
  const lines = useMemo(() => diffLines(oldText, newText), [oldText, newText]);
  const stats = useMemo(() => diffStats(lines), [lines]);
  const split = useMemo(() => splitDiff(lines), [lines]);

  return (
    <section>
      <header>
        <strong>{title ?? "Diff"}</strong>
        <span>{stats.added} additions, {stats.removed} removals</span>
        <button type="button" onClick={() => setView(view === "unified" ? "split" : "unified")}>
          {view === "unified" ? "Split view" : "Unified view"}
        </button>
        <button type="button" onClick={() => void copyText(newText)}>Copy new</button>
      </header>
      {view === "unified" ? (
        <pre>{lines.map((line, index) => (
          <div key={index} data-kind={line.kind}>
            <span>{line.oldLineNo ?? ""}</span><span>{line.newLineNo ?? ""}</span>
            <span>{line.kind === "add" ? "+" : line.kind === "remove" ? "-" : " "}</span>
            <code>{line.text}</code>
          </div>
        ))}</pre>
      ) : (
        <div>
          {[split.left, split.right].map((side, sideIndex) => (
            <pre key={sideIndex}>{side.map((line, index) => (
              <div key={index} data-kind={line.kind}>
                <span>{sideIndex === 0 ? (line.oldLineNo ?? "") : (line.newLineNo ?? "")}</span>
                <code>{line.text}</code>
              </div>
            ))}</pre>
          ))}
        </div>
      )}
    </section>
  );
}
