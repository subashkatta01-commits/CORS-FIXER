import { createServerFn } from "@tanstack/react-start";
import { normalizeInput } from "./diagnosis/parse";
import { runDiagnosis, sanitizedEvidence } from "./diagnosis/engine";

const db = globalThis.__B44_DB__ || {
  auth: { isAuthenticated: async () => false, me: async () => null },
  entities: new Proxy({}, {
    get: () => ({
      filter: async () => [],
      get: async () => null,
      create: async () => ({}),
      update: async () => ({}),
      delete: async () => ({}),
    }),
  }),
  integrations: { Core: { UploadFile: async () => ({ file_url: "" }) } },
};

export const getDiagnosis = createServerFn(async ({ sessionId }) => {
  if (!db.entities.DebugSession) return { sessionId, status: "error", results: [] };
  const sessions = await db.entities.DebugSession.filter({ id: sessionId });
  return { sessionId, status: "ok", results: sessions };
});

export const saveAnalysis = createServerFn(async ({ sessionId, data }) => {
  if (!db.entities.DebugSession) return { success: false, error: "Database not available" };
  const session = await db.entities.DebugSession.create({
    id: sessionId,
    ...data,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });
  return { success: true, sessionId, session };
});

export const runAnalysis = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(async ({ data: evidence }) => {
    const diagnosis = runDiagnosis(evidence);
    const sanitized = sanitizedEvidence(normalizeInput(evidence));
    return { diagnosis, sanitizedEvidence: sanitized };
  });

export const getAuthStatus = createServerFn(async () => {
  if (!db) return { authenticated: false, user: null };
  const isAuthenticated = await db.auth.isAuthenticated();
  const user = isAuthenticated ? await db.auth.me() : null;
  return { authenticated: isAuthenticated, user };
});

export const listSessions = createServerFn(async () => {
  if (!db.entities.DebugSession) return [];
  return await db.entities.DebugSession.filter({});
});
