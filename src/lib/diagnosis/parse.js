const SENSITIVE_HEADERS = new Set([
  "authorization",
  "cookie",
  "set-cookie",
  "x-api-key",
  "x-auth-token",
  "proxy-authorization",
]);

const SENSITIVE_KEYS = [
  /api.?key/i,
  /secret/i,
  /token/i,
  /password/i,
  /passwd/i,
  /credential/i,
  /private.?key/i,
];

function isSensitiveKey(key) {
  return SENSITIVE_KEYS.some((re) => re.test(key));
}

export function redactHeaders(headers) {
  if (!headers || typeof headers !== "object") return {};
  const out = {};
  for (const [key, value] of Object.entries(headers)) {
    if (SENSITIVE_HEADERS.has(key.toLowerCase()) || isSensitiveKey(key)) {
      out[key] = "[redacted]";
    } else {
      out[key] = value;
    }
  }
  return out;
}

const SENSITIVE_PATTERNS = [
  /Bearer\s+[\w-]+(\.[\w-]+){2}/gi,
  /api[_-]?key["']?\s*[:=]\s*["']?[\w-]{20,}/gi,
  /access[_-]?token["']?\s*[:=]\s*["']?[\w-]{20,}/gi,
  /refresh[_-]?token["']?\s*[:=]\s*["']?[\w-]{20,}/gi,
  /password["']?\s*[:=]\s*["']?[^\s"',}]+/gi,
  /secret["']?\s*[:=]\s*["']?[\w-]{20,}/gi,
];

export function redactText(text) {
  if (!text || typeof text !== "string") return "";
  let out = String(text);
  for (const pat of SENSITIVE_PATTERNS) {
    out = out.replace(pat, "[redacted]");
  }
  return out;
}

export function normalizeInput(rawInput) {
  const ctx = {
    message: rawInput?.message || rawInput?.error || rawInput?.consoleError || "",
    apiUrl: rawInput?.apiUrl || rawInput?.url || "",
    apiPath: "",
    method: rawInput?.method || "GET",
    status: rawInput?.status || null,
    frontendOrigin: rawInput?.frontendOrigin || "",
    backendOrigin: rawInput?.backendOrigin || "",
    reqHeaders: { raw: rawInput?.requestHeaders || {}, redacted: {} },
    resHeaders: { raw: rawInput?.responseHeaders || {}, redacted: {} },
    payload: rawInput?.payload || "",
    frontendCode: rawInput?.frontendCode || "",
    backendCode: rawInput?.backendCode || "",
    screenshotUri: rawInput?.screenshotUri || "",
    frontendFramework: rawInput?.frontendFramework || "unknown",
    backendFramework: rawInput?.backendFramework || "unknown",
  };

  // Extract path from URL
  try {
    const u = new URL(ctx.apiUrl);
    ctx.apiPath = u.pathname;
  } catch {
    ctx.apiPath = ctx.apiUrl;
  }

  ctx.reqHeaders.redacted = redactHeaders(ctx.reqHeaders.raw);
  ctx.resHeaders.redacted = redactHeaders(ctx.resHeaders.raw);

  return ctx;
}
