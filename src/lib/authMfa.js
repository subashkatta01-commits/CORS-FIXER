const db = globalThis.__B44_DB__ || {
  auth: { isAuthenticated: async () => false, me: async () => null },
  entities: new Proxy({}, { get: () => ({ filter: async () => [], get: async () => null, create: async () => ({}), update: async () => ({}), delete: async () => ({}) }) }),
  integrations: { Core: { UploadFile: async () => ({ file_url: "" }) } },
};

export async function verifyMfa(code) {
  if (!db.auth.verifyMfa) return { success: false, error: "MFA not supported" };
  return db.auth.verifyMfa(code);
}

export async function setupMfa() {
  if (!db.auth.setupMfa) return { success: false, error: "MFA setup not supported" };
  return db.auth.setupMfa();
}

export async function disableMfa() {
  if (!db.auth.disableMfa) return { success: false, error: "MFA disable not supported" };
  return db.auth.disableMfa();
}
