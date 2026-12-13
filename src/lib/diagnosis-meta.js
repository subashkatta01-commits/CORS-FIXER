// Client-safe presentation metadata for every diagnosis category.

export const STAGES = [
  { id: "frontend", label: "Frontend", note: "App code · fetch call" },
  { id: "browser", label: "Browser", note: "Policy · mixed content" },
  { id: "network", label: "Network", note: "DNS · TLS · transport" },
  { id: "backend", label: "Backend", note: "CORS · auth · routing" },
  { id: "response", label: "API Response", note: "Status · body" },
];

export const CATEGORY_META = {
  cors_missing_header: { label: "CORS · missing header", stage: "backend", severity: "critical", note: "CORS middleware" },
  cors_origin_mismatch: { label: "CORS · origin not allowed", stage: "backend", severity: "critical", note: "allowed origins" },
  cors_credentials: { label: "CORS · credentials conflict", stage: "backend", severity: "critical", note: "credentials policy" },
  cors_preflight: { label: "CORS · preflight rejected", stage: "network", severity: "critical", note: "OPTIONS request" },
  cors_preflight_status: { label: "CORS · preflight non-2xx", stage: "network", severity: "critical", note: "OPTIONS status" },
  cors_header_not_allowed: { label: "CORS · header not allowed", stage: "backend", severity: "high", note: "allow-headers list" },
  cors_method_not_allowed: { label: "CORS · method not allowed", stage: "backend", severity: "high", note: "allow-methods list" },
  cors_redirect: { label: "CORS · redirect on preflight", stage: "backend", severity: "high", note: "preflight redirect" },
  cors_multiple_values: { label: "CORS · duplicate header", stage: "backend", severity: "high", note: "single origin header" },
  auth_unauthorized: { label: "Auth · 401 unauthorized", stage: "backend", severity: "high", note: "auth middleware" },
  auth_forbidden: { label: "Auth · 403 forbidden", stage: "backend", severity: "high", note: "authorization rules" },
  route_not_found: { label: "HTTP · 404 endpoint missing", stage: "response", severity: "high", note: "API routing" },
  server_error: { label: "Backend · 5xx error", stage: "backend", severity: "critical", note: "handler exception" },
  gateway_timeout: { label: "Gateway · 504 timeout", stage: "network", severity: "high", note: "upstream proxy" },
  rate_limited: { label: "HTTP · 429 rate limited", stage: "backend", severity: "medium", note: "rate limiter" },
  request_invalid: { label: "HTTP · 4xx rejected", stage: "backend", severity: "medium", note: "request validation" },
  server_down: { label: "Network · server unreachable", stage: "network", severity: "critical", note: "server process" },
  dns_failure: { label: "Network · DNS lookup failed", stage: "network", severity: "critical", note: "DNS resolution" },
  ssl_failure: { label: "Network · TLS certificate", stage: "network", severity: "critical", note: "TLS handshake" },
  offline: { label: "Network · browser offline", stage: "browser", severity: "medium", note: "client connectivity" },
  network_generic: { label: "Network · request failed", stage: "network", severity: "medium", note: "transport" },
  timeout: { label: "Network · request timeout", stage: "network", severity: "high", note: "client/server timing" },
  mixed_content: { label: "Browser · mixed content", stage: "browser", severity: "critical", note: "HTTPS page, HTTP API" },
  insufficient: { label: "Inconclusive · more evidence needed", stage: "frontend", severity: "info", note: "collect evidence" },
  resolved: { label: "Resolved · request completes", stage: "response", severity: "info", note: "2xx response received" },
};

export function categoryMeta(category) {
  return CATEGORY_META[category] || CATEGORY_META.insufficient;
}

export const SEVERITY_STYLE = {
  critical: { label: "Critical", text: "text-[#F87171]", bg: "bg-[#EF4444]/12", border: "border-[#EF4444]/35", dot: "bg-[#EF4444]" },
  high: { label: "High", text: "text-[#FBBF24]", bg: "bg-[#F59E0B]/12", border: "border-[#F59E0B]/35", dot: "bg-[#F59E0B]" },
  medium: { label: "Medium", text: "text-[#93C5FD]", bg: "bg-[#3B82F6]/12", border: "border-[#3B82F6]/35", dot: "bg-[#3B82F6]" },
  low: { label: "Low", text: "text-[#A5B4FC]", bg: "bg-[#8B5CF6]/12", border: "border-[#8B5CF6]/35", dot: "bg-[#8B5CF6]" },
  info: { label: "Info", text: "text-muted-foreground", bg: "bg-secondary", border: "border-border", dot: "bg-muted-foreground" },
};

export const VERIFICATION_META = {
  unverified: { label: "Not verified", tone: "text-muted-foreground", bg: "bg-secondary" },
  applied: { label: "Fix applied", tone: "text-[#93C5FD]", bg: "bg-[#3B82F6]/12" },
  resolved: { label: "Resolved", tone: "text-[#34D399]", bg: "bg-[#10B981]/12" },
  still_failing: { label: "Still failing", tone: "text-[#F87171]", bg: "bg-[#EF4444]/12" },
};

export const FRONTEND_FRAMEWORKS = [
  { value: "unknown", label: "Detect automatically" },
  { value: "react", label: "React" },
  { value: "nextjs", label: "Next.js" },
  { value: "angular", label: "Angular" },
  { value: "vue", label: "Vue" },
  { value: "javascript", label: "Vanilla JavaScript" },
];

export const BACKEND_FRAMEWORKS = [
  { value: "unknown", label: "Detect automatically" },
  { value: "express", label: "Express.js" },
  { value: "django", label: "Django" },
  { value: "flask", label: "Flask" },
  { value: "fastapi", label: "FastAPI" },
  { value: "spring", label: "Spring Boot" },
  { value: "laravel", label: "Laravel" },
  { value: "aspnet", label: "ASP.NET Core" },
];

export function frameworkLabel(value) {
  const all = [...FRONTEND_FRAMEWORKS, ...BACKEND_FRAMEWORKS];
  return all.find((f) => f.value === value)?.label || "Not detected";
}