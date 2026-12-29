/* Shared SOP documents API.
   GET    /api/docs            -> { overrides, updatedAt }   (open read)
   PUT    /api/docs { doc }    -> merge one document         (open write)
   DELETE /api/docs { code }   -> remove one shared document (open write)
   Storage: Netlify Blobs store "sop-shared", single JSON blob.
   No edit code: every save is automatically shared so everyone sees it
   (owner's decision 2026-12-29). Anyone with the site link can edit.
   Edit history: doc.history = [{ at: ISO timestamp }, ...]; the server
   unions the incoming history with the stored one (by timestamp, capped
   at 50) so concurrent editors don't wipe each other's history. */
import { getStore } from "@netlify/blobs";

const STORE = "sop-shared";
const KEY = "overrides-v1";
const MAX_BYTES = 512 * 1024;
const MAX_HISTORY = 50;

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

async function readAll(store) {
  const raw = await store.get(KEY, { type: "json" });
  if (raw && typeof raw === "object" && raw.overrides) return raw;
  return { overrides: {}, updatedAt: null };
}

function mergeHistory(prevDoc, nextDoc) {
  const seen = new Set();
  const entries = [];
  const push = (h) => {
    if (h && typeof h.at === "string" && !seen.has(h.at)) {
      seen.add(h.at);
      entries.push({ at: h.at });
    }
  };
  (Array.isArray(prevDoc && prevDoc.history) ? prevDoc.history : []).forEach(push);
  (Array.isArray(nextDoc.history) ? nextDoc.history : []).forEach(push);
  if (!entries.length) entries.push({ at: new Date().toISOString() });
  entries.sort((a, b) => (a.at < b.at ? -1 : 1));
  return entries.slice(-MAX_HISTORY);
}

export default async (req) => {
  const store = getStore(STORE);
  if (req.method === "GET") {
    const data = await readAll(store);
    return json(200, data);
  }
  if (req.method === "PUT" || req.method === "DELETE") {
    const text = await req.text();
    if (text.length > MAX_BYTES) return json(413, { error: "document too large" });
    let body;
    try { body = JSON.parse(text); } catch { return json(400, { error: "invalid JSON" }); }
    const data = await readAll(store);
    if (req.method === "DELETE") {
      const code = body && body.code;
      if (typeof code !== "string" || !code.trim()) {
        return json(400, { error: "code required" });
      }
      delete data.overrides[code];
      data.updatedAt = new Date().toISOString();
      await store.setJSON(KEY, data);
      return json(200, data);
    }
    const doc = body && body.doc;
    if (!doc || typeof doc.code !== "string" || !doc.code.trim() || !Array.isArray(doc.steps)) {
      return json(400, { error: "doc with code and steps[] required" });
    }
    doc.history = mergeHistory(data.overrides[doc.code], doc);
    data.overrides[doc.code] = doc;
    data.updatedAt = new Date().toISOString();
    await store.setJSON(KEY, data);
    return json(200, data);
  }
  return json(405, { error: "method not allowed" });
};
