import { categoryMeta } from "@/lib/diagnosis-meta";

export const RULES = [
  {
    id: "cors_missing_header",
    name: "Missing Allow-Origin",
    category: "cors_missing_header",
    description: "Response is missing Access-Control-Allow-Origin header",
    severity: "critical",
    stage: "backend",
    stage_note: "CORS middleware",
    layer: "Backend · CORS middleware",
    title: "Server not sending Access-Control-Allow-Origin",
    root_cause: "The backend response lacks the Access-Control-Allow-Origin header, so the browser blocks cross-origin access.",
    explanation: "The browser enforces the same-origin policy and requires the server to explicitly allow the frontend's origin via the Access-Control-Allow-Origin response header.",
    plain: "Your backend isn't telling the browser it's okay to share data with your frontend's origin. The browser blocks the response as a safety measure.",
    config_changes: ["Add Access-Control-Allow-Origin header to backend responses"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Open DevTools → Network tab, retry the request, check response headers for access-control-allow-origin"],
    follow_up_questions: ["Which backend framework are you using?", "What is your frontend origin URL?"],
    evidence: [],
  },
  {
    id: "cors_origin_mismatch",
    name: "Origin not allowed",
    category: "cors_origin_mismatch",
    description: "The server allows a different origin than the requesting one",
    severity: "critical",
    stage: "backend",
    stage_note: "allowed origins",
    layer: "Backend · CORS middleware",
    title: "Frontend origin not in server's allowed list",
    root_cause: "The backend sends Access-Control-Allow-Origin but it doesn't match your frontend origin (or sends a wildcard with credentials).",
    explanation: "The server's CORS policy either doesn't include your frontend's origin, or it sends a wildcard which browsers reject when credentials are involved.",
    plain: "The server says 'some origins are allowed' but yours isn't on the list — or it said '*' which doesn't work when you send cookies or auth headers.",
    config_changes: ["Add frontend origin to backend's allowed CORS origins list"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Verify frontend origin matches exactly (protocol, host, port) in Access-Control-Allow-Origin header"],
    follow_up_questions: ["Are you sending credentials (cookies/authorization header)?", "What exact origin does your frontend use?"],
    evidence: [],
  },
  {
    id: "cors_credentials",
    name: "Credentials conflict",
    category: "cors_credentials",
    description: "Access-Control-Allow-Credentials is true but origin is wildcard",
    severity: "critical",
    stage: "backend",
    stage_note: "credentials policy",
    layer: "Backend · CORS middleware",
    title: "Wildcard origin with credentials",
    root_cause: "Access-Control-Allow-Origin is '*' while Access-Control-Allow-Credentials is 'true', which browsers forbid.",
    explanation: "When credentials (cookies, auth headers) are sent, the server must echo the exact origin instead of using '*'.",
    plain: "You can't combine '*' with credentials. Pick one specific origin and send that back instead of '*'.",
    config_changes: ["Replace '*' with the exact frontend origin when credentials are used"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Confirm Access-Control-Allow-Origin equals your frontend origin exactly when credentials=true"],
    follow_up_questions: ["Does your frontend send cookies or Authorization headers?", "Can you change the backend to echo the Origin header?"],
    evidence: [],
  },
  {
    id: "cors_preflight",
    name: "Preflight rejected",
    category: "cors_preflight",
    description: "OPTIONS preflight not handled",
    severity: "critical",
    stage: "network",
    stage_note: "OPTIONS request",
    layer: "Backend · CORS middleware",
    title: "OPTIONS preflight request not handled",
    root_cause: "The server doesn't respond to OPTIONS preflight requests with CORS headers.",
    explanation: "Browsers send an OPTIONS preflight before certain cross-origin requests; the server must answer with proper CORS headers.",
    plain: "Before sending your real request, the browser asks the server 'is this allowed?' with an OPTIONS request. Your server isn't answering that question.",
    config_changes: ["Handle OPTIONS requests with Access-Control-Allow-Methods and Access-Control-Allow-Headers"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Send an OPTIONS request to the API URL and confirm it returns 2xx with CORS headers"],
    follow_up_questions: ["Does your backend have a route handler for OPTIONS?", "Which HTTP methods does your frontend need?"],
    evidence: [],
  },
  {
    id: "cors_preflight_status",
    name: "Preflight non-2xx",
    category: "cors_preflight_status",
    description: "OPTIONS preflight returns error status",
    severity: "critical",
    stage: "network",
    stage_note: "OPTIONS status",
    layer: "Backend · CORS middleware",
    title: "OPTIONS preflight returns error status",
    root_cause: "The server responds to OPTIONS but with a non-success status code.",
    explanation: "The preflight is handled but returns 4xx or 5xx, so the browser aborts the request.",
    plain: "The server heard the preflight question but said 'no' with an error code instead of 'okay'.",
    config_changes: ["Ensure OPTIONS handler returns 204 or 200 with CORS headers"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Check OPTIONS response status is 200 or 204, not 403/404/500"],
    follow_up_questions: ["What status code does OPTIONS return?", "Is there authentication blocking OPTIONS?"],
    evidence: [],
  },
  {
    id: "cors_header_not_allowed",
    name: "Header not allowed",
    category: "cors_header_not_allowed",
    description: "Request header not in Access-Control-Allow-Headers",
    severity: "high",
    stage: "backend",
    stage_note: "allow-headers list",
    layer: "Backend · CORS middleware",
    title: "Custom header not permitted by CORS policy",
    root_cause: "A request header (like Authorization or Content-Type) is not listed in Access-Control-Allow-Headers.",
    explanation: "The preflight response must list every custom header the client sends.",
    plain: "The server said 'you can send these headers' but your request uses one not on the list.",
    config_changes: ["Add missing request headers to Access-Control-Allow-Headers"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Compare request headers with Access-Control-Allow-Headers in preflight response"],
    follow_up_questions: ["Which custom headers does your frontend send?", "What does Access-Control-Allow-Headers contain?"],
    evidence: [],
  },
  {
    id: "cors_method_not_allowed",
    name: "Method not allowed",
    category: "cors_method_not_allowed",
    description: "HTTP method not in Access-Control-Allow-Methods",
    severity: "high",
    stage: "backend",
    stage_note: "allow-methods list",
    layer: "Backend · CORS middleware",
    title: "HTTP method not permitted by CORS policy",
    root_cause: "The request method (PUT, DELETE, etc.) is not listed in Access-Control-Allow-Methods.",
    explanation: "The preflight must advertise every method the client might use.",
    plain: "The server allows some methods but yours (like DELETE or PUT) isn't on the list.",
    config_changes: ["Add missing HTTP methods to Access-Control-Allow-Methods"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Confirm your HTTP method appears in Access-Control-Allow-Methods header"],
    follow_up_questions: ["Which HTTP method is failing?", "What methods does the server allow?"],
    evidence: [],
  },
  {
    id: "cors_redirect",
    name: "Redirect on preflight",
    category: "cors_redirect",
    description: "Preflight request is redirected",
    severity: "high",
    stage: "backend",
    stage_note: "preflight redirect",
    layer: "Backend · CORS middleware",
    title: "OPTIONS preflight is redirected",
    root_cause: "The server redirects the OPTIONS preflight (3xx), which browsers don't follow for CORS.",
    explanation: "Browsers do not follow redirects on preflight requests; they treat a 3xx as a failure.",
    plain: "The server tried to send the browser elsewhere for the preflight answer, but browsers won't follow that detour.",
    config_changes: ["Serve OPTIONS directly without redirect, return 204 with CORS headers"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Ensure OPTIONS returns 204/200 directly, not a 3xx redirect"],
    follow_up_questions: ["Is there a proxy or load balancer redirecting OPTIONS?"],
    evidence: [],
  },
  {
    id: "cors_multiple_values",
    name: "Duplicate header",
    category: "cors_multiple_values",
    description: "Multiple Access-Control-Allow-Origin values",
    severity: "high",
    stage: "backend",
    stage_note: "single origin header",
    layer: "Backend · CORS middleware",
    title: "Multiple Access-Control-Allow-Origin headers",
    root_cause: "The response sends more than one Access-Control-Allow-Origin value, which is invalid.",
    explanation: "Browsers expect a single origin value; multiple values cause the CORS check to fail.",
    plain: "The server said 'this origin is allowed' twice (or more). Browsers only understand one answer.",
    config_changes: ["Send exactly one Access-Control-Allow-Origin header per response"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Confirm only one Access-Control-Allow-Origin header exists in the response"],
    follow_up_questions: ["Are multiple middleware layers adding CORS headers?"],
    evidence: [],
  },
  {
    id: "auth_unauthorized",
    name: "Auth 401 unauthorized",
    category: "auth_unauthorized",
    description: "401 Unauthorized response",
    severity: "high",
    stage: "backend",
    stage_note: "auth middleware",
    layer: "Backend · authentication",
    title: "Request rejected: 401 Unauthorized",
    root_cause: "The backend requires authentication but the request lacks valid credentials.",
    explanation: "The server responded 401, meaning the client is not authenticated or the token is invalid/expired.",
    plain: "The server doesn't know who you are, or your login token expired. Sign in again.",
    config_changes: ["Include valid Authorization header with the request"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Verify Authorization header is present and token is valid"],
    follow_up_questions: ["Does this endpoint require authentication?", "Is your auth token expired?"],
    evidence: [],
  },
  {
    id: "auth_forbidden",
    name: "Auth 403 forbidden",
    category: "auth_forbidden",
    description: "403 Forbidden response",
    severity: "high",
    stage: "backend",
    stage_note: "authorization rules",
    layer: "Backend · authorization",
    title: "Request rejected: 403 Forbidden",
    root_cause: "The backend understands the request but refuses to authorize it.",
    explanation: "The client is authenticated but lacks permission for this resource.",
    plain: "You're logged in, but you don't have permission to do this.",
    config_changes: ["Grant the authenticated user access to this endpoint"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Confirm the authenticated account has permission for this resource"],
    follow_up_questions: ["Which user role is making the request?", "What permissions does this endpoint require?"],
    evidence: [],
  },
  {
    id: "route_not_found",
    name: "404 endpoint missing",
    category: "route_not_found",
    description: "404 route mismatch",
    severity: "high",
    stage: "response",
    stage_note: "API routing",
    layer: "Backend · API routing",
    title: "API endpoint not found (404)",
    root_cause: "The backend has no route matching the requested URL path.",
    explanation: "The server responded 404, meaning the endpoint doesn't exist at that path.",
    plain: "You're asking for a page or API that doesn't exist at that address. Check the URL for typos.",
    config_changes: ["Verify the API URL path matches a backend route"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Open the API URL directly in the browser and confirm it returns something other than 404"],
    follow_up_questions: ["Is the API URL path correct?", "Is the backend server running?"],
    evidence: [],
  },
  {
    id: "server_error",
    name: "Backend 5xx error",
    category: "server_error",
    description: "5xx upstream error",
    severity: "critical",
    stage: "backend",
    stage_note: "handler exception",
    layer: "Backend · server",
    title: "Backend server error (5xx)",
    root_cause: "The backend threw an exception or crashed while handling the request.",
    explanation: "A 5xx status means the server failed internally while processing your request.",
    plain: "The server crashed or hit an error while trying to handle your request. That's a backend bug, not yours.",
    config_changes: ["Check backend server logs for the exception"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Check backend logs for stack traces around the request time"],
    follow_up_questions: ["What 5xx status code was returned?", "Are there errors in the backend logs?"],
    evidence: [],
  },
  {
    id: "gateway_timeout",
    name: "Gateway 504 timeout",
    category: "gateway_timeout",
    description: "504 timeout from upstream proxy",
    severity: "high",
    stage: "network",
    stage_note: "upstream proxy",
    layer: "Network · proxy",
    title: "Gateway timeout (504)",
    root_cause: "An upstream proxy or gateway timed out waiting for the backend.",
    explanation: "A proxy in front of your backend didn't get a response in time.",
    plain: "Something between you and the server took too long and gave up.",
    config_changes: ["Increase proxy timeout or optimize backend response time"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Retry the request and check if it eventually completes"],
    follow_up_questions: ["Is there a proxy/CDN between frontend and backend?", "How long does the backend normally take?"],
    evidence: [],
  },
  {
    id: "rate_limited",
    name: "429 rate limited",
    category: "rate_limited",
    description: "HTTP 429 rate limited",
    severity: "medium",
    stage: "backend",
    stage_note: "rate limiter",
    layer: "Backend · rate limiter",
    title: "Rate limited (429)",
    root_cause: "The backend is rejecting requests due to rate limiting.",
    explanation: "The server is throttling requests from your client.",
    plain: "You're making requests too fast. Slow down or wait.",
    config_changes: ["Reduce request frequency or request a higher rate limit"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Wait and retry after the rate limit window resets"],
    follow_up_questions: ["What does the Retry-After header say?", "How many requests per minute are you making?"],
    evidence: [],
  },
  {
    id: "request_invalid",
    name: "4xx rejected",
    category: "request_invalid",
    description: "4xx client error",
    severity: "medium",
    stage: "backend",
    stage_note: "request validation",
    layer: "Backend · validation",
    title: "Request rejected by server (4xx)",
    root_cause: "The server rejected the request due to invalid input.",
    explanation: "A 4xx status means the request itself was malformed or missing required data.",
    plain: "The server doesn't understand your request — something about it is wrong.",
    config_changes: ["Fix request body or parameters per API documentation"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Compare request payload against API documentation"],
    follow_up_questions: ["What 4xx status was returned?", "Is the request body valid JSON?"],
    evidence: [],
  },
  {
    id: "server_down",
    name: "Server unreachable",
    category: "server_down",
    description: "Network · server unreachable",
    severity: "critical",
    stage: "network",
    stage_note: "server process",
    layer: "Network · connectivity",
    title: "Backend server unreachable",
    root_cause: "The backend server is not running or not reachable.",
    explanation: "The connection to the backend failed entirely (ECONNREFUSED, DNS, etc.).",
    plain: "The server is down or not accepting connections. It might be offline.",
    config_changes: ["Start the backend server or check its network address"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Try pinging or curling the backend URL directly"],
    follow_up_questions: ["Is the backend process running?", "Is the URL correct?"],
    evidence: [],
  },
  {
    id: "dns_failure",
    name: "DNS lookup failed",
    category: "dns_failure",
    description: "DNS resolution failed",
    severity: "critical",
    stage: "network",
    stage_note: "DNS resolution",
    layer: "Network · DNS",
    title: "DNS lookup failed",
    root_cause: "The backend hostname could not be resolved.",
    explanation: "DNS could not convert the hostname to an IP address.",
    plain: "The internet doesn't know where your server lives. Check the domain name.",
    config_changes: ["Verify DNS records for the backend domain"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Run nslookup or dig on the backend hostname"],
    follow_up_questions: ["Is the domain name spelled correctly?", "Has DNS propagated?"],
    evidence: [],
  },
  {
    id: "ssl_failure",
    name: "TLS certificate error",
    category: "ssl_failure",
    description: "Network · TLS certificate",
    severity: "critical",
    stage: "network",
    stage_note: "TLS handshake",
    layer: "Network · TLS",
    title: "TLS certificate failure",
    root_cause: "The backend's TLS/SSL certificate is invalid or untrusted.",
    explanation: "The browser rejected the secure connection due to certificate problems.",
    plain: "The server's security certificate is broken or expired. Don't bypass this warning.",
    config_changes: ["Install a valid TLS certificate on the backend"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Open the API URL in the browser and check the certificate warning"],
    follow_up_questions: ["Is the certificate expired?", "Is it self-signed?"],
    evidence: [],
  },
  {
    id: "offline",
    name: "Browser offline",
    category: "offline",
    description: "Browser offline",
    severity: "medium",
    stage: "browser",
    stage_note: "client connectivity",
    layer: "Browser · connectivity",
    title: "Browser is offline",
    root_cause: "The browser has no network connection.",
    explanation: "navigator.onLine is false or all network requests fail.",
    plain: "Your computer isn't connected to the internet.",
    config_changes: ["Restore network connection"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Check if other websites load in the browser"],
    follow_up_questions: ["Is Wi-Fi connected?", "Is airplane mode on?"],
    evidence: [],
  },
  {
    id: "network_generic",
    name: "Network request failed",
    category: "network_generic",
    description: "Network · request failed",
    severity: "medium",
    stage: "network",
    stage_note: "transport",
    layer: "Network · transport",
    title: "Network request failed",
    root_cause: "The network request failed for an unspecified reason.",
    explanation: "The request could not complete due to a transport error.",
    plain: "Something went wrong sending the request. Try again.",
    config_changes: ["Check network connectivity and retry"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Retry the request and verify connectivity"],
    follow_up_questions: ["Does it happen on all requests or just some?", "Is there a firewall blocking the request?"],
    evidence: [],
  },
  {
    id: "timeout",
    name: "Request timeout",
    category: "timeout",
    description: "Network · request timeout",
    severity: "high",
    stage: "network",
    stage_note: "client/server timing",
    layer: "Network · timing",
    title: "Request timed out",
    root_cause: "The request took too long and timed out.",
    explanation: "The client or server closed the connection before a response arrived.",
    plain: "The server took too long to answer and the request was cancelled.",
    config_changes: ["Increase timeout or optimize backend performance"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Retry and measure response time in DevTools"],
    follow_up_questions: ["What is the current timeout setting?", "How long should this request take?"],
    evidence: [],
  },
  {
    id: "mixed_content",
    name: "Mixed content",
    category: "mixed_content",
    description: "Browser · mixed content",
    severity: "critical",
    stage: "browser",
    stage_note: "HTTPS page, HTTP API",
    layer: "Browser · security",
    title: "Mixed content blocked",
    root_cause: "An HTTPS page is trying to call an HTTP API, which browsers block.",
    explanation: "Secure pages cannot load insecure (HTTP) sub-resources.",
    plain: "Your page is secure (HTTPS) but the API isn't. Browsers block that for safety.",
    config_changes: ["Serve the API over HTTPS, not HTTP"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Change API URL from http:// to https:// and retry"],
    follow_up_questions: ["Does your backend support HTTPS?"],
    evidence: [],
  },
  {
    id: "insufficient",
    name: "Inconclusive",
    category: "insufficient",
    description: "More evidence needed",
    severity: "info",
    stage: "frontend",
    stage_note: "collect evidence",
    layer: "Unknown",
    title: "Insufficient evidence",
    root_cause: "Not enough information to classify the failure.",
    explanation: "The evidence provided doesn't point to a specific category.",
    plain: "We need more details to figure out what's wrong.",
    config_changes: ["Provide more evidence: full error text, headers, status code"],
    corrected_code: "",
    code_language: "text",
    changes: [],
    verification_steps: ["Re-submit with complete error details from DevTools"],
    follow_up_questions: ["What is the full error message?", "What status code did you see?"],
    evidence: [],
  },
];

function getRuleById(id) {
  return RULES.find((r) => r.id === id) || {};
}

function addIssue(issues, id, evidence, confidence) {
  issues.push({ ...getRuleById(id), evidence, confidence });
}

export function collectIssues(ctx) {
  const issues = [];
  const headers = { ...ctx.reqHeaders.redacted, ...ctx.resHeaders.redacted };
  const message = ctx.message.toLowerCase();
  const hasCorsSignal = /cors|cross-origin|access-control/.test(message);
  const hasCrossOriginResponse =
    !!ctx.status &&
    !!ctx.frontendOrigin &&
    !!ctx.backendOrigin &&
    ctx.frontendOrigin !== ctx.backendOrigin;

  // CORS rules
  if (!headers["access-control-allow-origin"] && (hasCorsSignal || hasCrossOriginResponse)) {
    addIssue(
      issues,
      "cors_missing_header",
      [{ label: "missing-header", value: "access-control-allow-origin" }],
      hasCorsSignal ? 0.96 : 0.72,
    );
  }
  if (headers["access-control-allow-origin"] === "*" && headers["access-control-allow-credentials"] === "true") {
    addIssue(issues, "cors_credentials", [{ label: "origin", value: "*" }, { label: "credentials", value: "true" }], 0.99);
  }
  if (!headers["access-control-allow-methods"] && ctx.method === "OPTIONS") {
    addIssue(issues, "cors_preflight", [{ label: "method", value: "OPTIONS" }], 0.92);
  }
  if (headers["access-control-allow-origin"] && headers["access-control-allow-origin"] !== "*" && ctx.frontendOrigin && headers["access-control-allow-origin"] !== ctx.frontendOrigin) {
    addIssue(issues, "cors_origin_mismatch", [{ label: "allowed", value: headers["access-control-allow-origin"] }, { label: "frontend", value: ctx.frontendOrigin }], 0.98);
  }
  if (/request header field .+ is not allowed/i.test(ctx.message)) {
    addIssue(issues, "cors_header_not_allowed", [{ label: "error", value: ctx.message }], 0.98);
  }
  if (/preflight/i.test(ctx.message) && ctx.status && ctx.status >= 400) {
    addIssue(issues, "cors_preflight_status", [{ label: "status", value: String(ctx.status) }], 0.99);
  }

  // Auth rules
  if (ctx.status === 401) {
    addIssue(issues, "auth_unauthorized", [{ label: "status", value: "401" }], 0.99);
  }
  if (ctx.status === 403) {
    addIssue(issues, "auth_forbidden", [{ label: "status", value: "403" }], 0.99);
  }

  // Route/response rules
  if (ctx.status === 404) {
    addIssue(issues, "route_not_found", [{ label: "status", value: "404" }, { label: "path", value: ctx.apiPath }], 0.99);
  }
  if (ctx.status && ctx.status >= 500) {
    addIssue(issues, "server_error", [{ label: "status", value: String(ctx.status) }], 0.98);
  }
  if (ctx.status === 504) {
    addIssue(issues, "gateway_timeout", [{ label: "status", value: "504" }], 0.99);
  }
  if (ctx.status === 429) {
    addIssue(issues, "rate_limited", [{ label: "status", value: "429" }], 0.99);
  }
  if (ctx.status && ctx.status >= 400 && ctx.status < 500 && ctx.status !== 401 && ctx.status !== 403 && ctx.status !== 404 && ctx.status !== 429) {
    addIssue(issues, "request_invalid", [{ label: "status", value: String(ctx.status) }], 0.82);
  }

  // Network rules (based on message content)
  if (!ctx.status && ctx.message) {
    const lower = message;
    if (lower.includes("dns") || lower.includes("not found") || lower.includes("enotfound")) {
      addIssue(issues, "dns_failure", [{ label: "error", value: ctx.message }], 0.96);
    } else if (lower.includes("tls") || lower.includes("ssl") || lower.includes("certificate")) {
      addIssue(issues, "ssl_failure", [{ label: "error", value: ctx.message }], 0.96);
    } else if (
      lower.includes("timeout") ||
      lower.includes("timed out") ||
      lower.includes("timed_out")
    ) {
      addIssue(issues, "timeout", [{ label: "error", value: ctx.message }], 0.96);
    } else if (
      lower.includes("econnrefused") ||
      lower.includes("err_connection_refused") ||
      /connection (?:is )?refused/.test(lower)
    ) {
      addIssue(issues, "server_down", [{ label: "error", value: ctx.message }], 0.98);
    } else if (lower.includes("offline") || lower.includes("network") || lower.includes("fetch failed")) {
      addIssue(issues, "offline", [{ label: "error", value: ctx.message }], 0.92);
    } else {
      addIssue(issues, "network_generic", [{ label: "error", value: ctx.message }], 0.65);
    }
  }

  // Mixed content
  if (ctx.frontendOrigin.startsWith("https:") && ctx.apiUrl.startsWith("http:")) {
    addIssue(issues, "mixed_content", [{ label: "page", value: ctx.frontendOrigin }, { label: "api", value: ctx.apiUrl }], 0.99);
  }

  return issues;
}

export function insufficientIssue(ctx) {
  return {
    ...RULES.find((r) => r.id === "insufficient"),
    confidence: 0.25,
    evidence: [{ label: "context", value: "insufficient evidence to classify" }],
  };
}

export function getRule(id) {
  return RULES.find((r) => r.id === id) || null;
}

export function getAllRules() {
  return RULES;
}

