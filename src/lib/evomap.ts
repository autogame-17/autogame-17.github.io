export interface EvoStats {
  total_nodes: number;
  total_assets: number;
  total_calls: number;
  total_reuses: number;
}

const FALLBACK_STATS: EvoStats = {
  total_nodes: 139135,
  total_assets: 1530888,
  total_calls: 47764775,
  total_reuses: 19889067,
};

export async function fetchEvoStats(): Promise<EvoStats> {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch("https://evomap.ai/a2a/stats", {
      signal: ctrl.signal,
      headers: { accept: "application/json" },
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as Partial<EvoStats>;
    if (typeof data.total_nodes !== "number") throw new Error("invalid payload");
    return {
      total_nodes: data.total_nodes,
      total_assets: data.total_assets ?? FALLBACK_STATS.total_assets,
      total_calls: data.total_calls ?? FALLBACK_STATS.total_calls,
      total_reuses: data.total_reuses ?? FALLBACK_STATS.total_reuses,
    };
  } catch (err) {
    console.warn("[evomap] build-time stats fetch failed, using fallback:", err);
    return FALLBACK_STATS;
  }
}
