// Browser-local analysis storage: anonymous visitors get a real result page
// without a record in the database. Signed-in users get a saved session too.
const KEY = "corsfixer:analyses";

function readAll() {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

function writeAll(all) {
  if (typeof window === "undefined") return;
  try {
    const entries = Object.entries(all)
      .sort((a, b) => (b[1].created_at || "").localeCompare(a[1].created_at || ""))
      .slice(0, 30);
    window.localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    /* storage full or blocked — the result page still works from route state */
  }
}

export function newLocalId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function saveLocalAnalysis(id, payload) {
  const all = readAll();
  all[id] = { ...payload, created_at: new Date().toISOString() };
  writeAll(all);
}

export function getLocalAnalysis(id) {
  return readAll()[id] || null;
}

export function listLocalAnalyses() {
  return Object.entries(readAll())
    .map(([id, value]) => ({ id, ...value }))
    .sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""));
}