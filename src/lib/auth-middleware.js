export function authMiddleware({ context, next }) {
  const db = globalThis.__B44_DB__;
  const isAuthenticated = db ? db.auth.isAuthenticated() : false;
  if (!isAuthenticated) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  return next();
}
