export type DiffKind = "equal" | "add" | "remove";

export interface DiffLine {
  kind: DiffKind;
  text: string;
  oldLineNo?: number;
  newLineNo?: number;
}

export function diffLines(oldText: string, newText: string): DiffLine[] {
  const a = oldText.split("\n");
  const b = newText.split("\n");
  const rows = a.length + 1;
  const cols = b.length + 1;
  const dp: number[][] = Array.from({ length: rows }, () => Array(cols).fill(0));
  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) {
      dp[i]![j] = a[i] === b[j]
        ? (dp[i + 1]![j + 1] ?? 0) + 1
        : Math.max(dp[i + 1]![j] ?? 0, dp[i]![j + 1] ?? 0);
    }
  }
  const out: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      out.push({ kind: "equal", text: a[i] ?? "", oldLineNo: i + 1, newLineNo: j + 1 });
      i += 1; j += 1;
    } else if (j < b.length && (i >= a.length || (dp[i]?.[j + 1] ?? 0) > (dp[i + 1]?.[j] ?? 0))) {
      out.push({ kind: "add", text: b[j] ?? "", newLineNo: j + 1 });
      j += 1;
    } else {
      out.push({ kind: "remove", text: a[i] ?? "", oldLineNo: i + 1 });
      i += 1;
    }
  }
  return out;
}

export function splitDiff(lines: DiffLine[]): { left: DiffLine[]; right: DiffLine[] } {
  const left: DiffLine[] = [];
  const right: DiffLine[] = [];
  for (let i = 0; i < lines.length;) {
    const current = lines[i]!;
    if (current.kind === "equal") {
      left.push(current); right.push(current); i += 1; continue;
    }
    const removed: DiffLine[] = [];
    while (i < lines.length && lines[i]!.kind === "remove") { removed.push(lines[i]!); i += 1; }
    const added: DiffLine[] = [];
    while (i < lines.length && lines[i]!.kind === "add") { added.push(lines[i]!); i += 1; }
    const max = Math.max(removed.length, added.length);
    for (let k = 0; k < max; k += 1) {
      left.push(removed[k] ?? { kind: "equal", text: "" });
      right.push(added[k] ?? { kind: "equal", text: "" });
    }
  }
  return { left, right };
}

export function diffStats(lines: DiffLine[]) {
  return {
    added: lines.filter((l) => l.kind === "add").length,
    removed: lines.filter((l) => l.kind === "remove").length,
    unchanged: lines.filter((l) => l.kind === "equal").length,
  };
}
