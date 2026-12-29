/* Shared SOP documents API.
   GET  /api/docs           -> { overrides, updatedAt }   (open read)
   PUT  /api/docs { doc }   -> merge one document         (edit code required)
   Storage: Netlify Blobs store "sop-shared", single JSON blob.
   Write gate: header x-edit-code must equal env var SOP_EDIT_CODE.
   If SOP_EDIT_CODE is not set, the API answers 501 (not configured)
   so the UI can say so honestly instead of faking a sync. */
import { getStore } from "@netlify/blobs";

const STORE = "sop-shared";
const KEY = "overrides-v1";
const MAX_BYTES = 512 * 1024;

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function readAll(store) {
  const raw = await store.get(KEY, { type: "json" });
  if (raw && typeof raw === "object" && raw.overrides) return raw;
  return { overrides: {}, updatedAt: null };
}

export default async (req) => {
  const editCode = process.env.SOP_EDIT_CODE;
  if (!editCode) {
    return json(501, { error: "shared publishing not configured: set SOP_EDIT_CODE in Netlify environment variables" });
  }
  const store = getStore(STORE);
  if (req.method === "GET") {
    const data = await readAll(store);
    return json(200, data);
  }
  if (req.method === "PUT") {
    if (!safeEqual(req.headers.get("x-edit-code") || "", editCode)) {
      return json(401, { error: "wrong edit code" });
    }
    const text = await req.text();
    if (text.length > MAX_BYTES) return json(413, { error: "document too large" });
    let body;
    try { body = JSON.parse(text); } catch { return json(400, { error: "invalid JSON" }); }
    const doc = body && body.doc;
    if (!doc || typeof doc.code !== "string" || !doc.code.trim() || !Array.isArray(doc.steps)) {
      return json(400, { error: "doc with code and steps[] required" });
    }
    const data = await readAll(store);
    data.overrides[doc.code] = doc;
    data.updatedAt = new Date().toISOString();
    await store.setJSON(KEY, data);
    return json(200, data);
  }
  return json(405, { error: "method not allowed" });
};
