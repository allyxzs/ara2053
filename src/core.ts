// Core scoring for ARA 2053 — Factory Digital Twin Board. Zero dependencies.
export const AGENTE = "ara2053";
export const PORTA = 20530;
export const VERSAO = "1.0.0";
export const ACCENT = "#e879f9";
export const FIELDS = [
  { key: "uptime_pct", cap: 100, weight: 0.4, invert: false },
  { key: "cycle_time_s", cap: 120, weight: 0.35, invert: true },
  { key: "defect_pct", cap: 10, weight: 0.25, invert: true },
] as const;

export type Item = { name: string; [key: string]: string | number };
export type Scored = Item & { score: number; band: string };
export type Summary = { agente: string; porta: number; items: Scored[]; average: number; top: string; count: number };

export const DEMO_ITEMS: Item[] = [
  { name: "Cutting", uptime_pct: 94, cycle_time_s: 38, defect_pct: 1.2 },
  { name: "Welding", uptime_pct: 88, cycle_time_s: 72, defect_pct: 2.8 },
  { name: "Painting", uptime_pct: 91, cycle_time_s: 64, defect_pct: 1.9 },
  { name: "Assembly A", uptime_pct: 96, cycle_time_s: 45, defect_pct: 0.8 },
  { name: "Assembly B", uptime_pct: 83, cycle_time_s: 96, defect_pct: 3.6 },
  { name: "Packaging", uptime_pct: 98, cycle_time_s: 22, defect_pct: 0.4 },
];

export function band(score: number): string {
  return score >= 75 ? "high" : score >= 55 ? "moderate" : score >= 35 ? "watch" : "low";
}

export function scoreItem(item: Item): number {
  let total = 0;
  for (const f of FIELDS) {
    const value = Number(item[f.key]);
    if (!Number.isFinite(value)) throw new Error(`missing numeric field ${f.key}`);
    let x = Math.max(0, Math.min(1, value / f.cap));
    if (f.invert) x = 1 - x;
    total += f.weight * x;
  }
  return Math.round((total * 100 + 1e-9) * 10) / 10;
}

export function analyze(input: unknown): Summary {
  const items = Array.isArray(input) ? input : (input as { items?: unknown })?.items;
  if (!Array.isArray(items) || items.length === 0) throw new Error("items must be a non-empty list");
  const out: Scored[] = items.map((raw) => {
    const item = raw as Item;
    if (!item || typeof item.name !== "string" || item.name.trim() === "") throw new Error("each item needs a name");
    const score = scoreItem(item);
    const row: Scored = { name: item.name, score, band: band(score) };
    for (const f of FIELDS) row[f.key] = Number(item[f.key]);
    return row;
  });
  out.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  const average = Math.round((out.reduce((s, r) => s + r.score, 0) / out.length + 1e-9) * 10) / 10;
  return { agente: AGENTE, porta: PORTA, items: out, average, top: out[0].name, count: out.length };
}

export function demo(): Summary {
  return analyze(DEMO_ITEMS.map((i) => ({ ...i })));
}

const TITLES: Record<string, string> = {
  en: "ARA 2053 — Factory Digital Twin Board",
  pt: "ARA 2053 — Painel Gêmeo Digital da Fábrica",
  es: "ARA 2053 — Panel Gemelo Digital de la Fábrica",
};

export function report(summary: Summary, lang = "en"): string {
  const lines = [`${TITLES[lang] ?? TITLES.en} (demo, 2026-12-18)`];
  for (const r of summary.items) lines.push(`- ${r.name.padEnd(22)} ${r.score.toFixed(1).padStart(5)}  ${r.band}`);
  lines.push(`average ${summary.average.toFixed(1)} · top ${summary.top} · ${summary.count} items`);
  return lines.join("\n");
}
