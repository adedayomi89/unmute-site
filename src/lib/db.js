// Tiny Supabase REST client (no extra library). Keys are the *publishable* kind: safe to ship in the browser,
// because Row Level Security (see supabase/schema.sql) decides what visitors may do.
const URL_ = import.meta.env.VITE_SUPABASE_URL || "https://tgupbfsryynuiapmuevd.supabase.co";
const KEY = import.meta.env.VITE_SUPABASE_KEY || "sb_publishable_5IRRkzylr1qvudQi4NKT8w_QqZ-qnMD";
const H = { apikey: KEY, "Content-Type": "application/json" };

async function call(path, opts = {}) {
  const r = await fetch(`${URL_}/rest/v1/${path}`, { ...opts, headers: { ...H, ...(opts.headers || {}) } });
  if (!r.ok) throw new Error(`db ${r.status}`);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}
export const db = {
  insert: (table, row, returning = false) => call(table, { method: "POST", headers: { Prefer: returning ? "return=representation" : "return=minimal" }, body: JSON.stringify(row) }),
  list: (table, query = "") => call(`${table}?${query}`),
  rpc: (fn) => call(`rpc/${fn}`, { method: "POST", body: "{}" }),
};
