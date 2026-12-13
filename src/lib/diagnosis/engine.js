// The hybrid engine: rules decide, AI explains. Rule output is always complete on
// its own, so the product still works when the model is unavailable.
import { normalizeInput, redactHeaders, redactText } from "./parse";
import { collectIssues, insufficientIssue } from "./rules";
import { detectFrameworks } from "./frameworks";
import { buildFix } from "./fixes";
import { categoryMeta } from "@/lib/diagnosis-meta";

function unique(list) {
  return [...new Set(list.filter(Boolean).map((v) => String(v).trim()).filter(Boolean))];
}

function alternatives(primary, contributing, ctx) {
  const out = contributing.map((c) => `${c.label} — ${c.note}`);
  if (primary.category.startsWith("cors")) {
    out.push("A proxy or CDN stripping the Access-Control-* headers on the way back.");
    out.push("An error response produced before the CORS middleware runs (so the failure looks like CORS but the status is 5xx).");
  }
  if (primary.category === "route_not_found") {
    out.push("A reverse proxy rewriting or dropping the path prefix before it reaches the app.");
  }
  if (primary.category === "auth_unauthorized") {
    out.push("A token issued for a different environment (staging key against a production API).");
  }
  if (Object.keys(ctx.resHeaders.raw).length === 0 && !primary.category.startsWith("cors")) {
    out.push("No response headers were supplied — a CORS rejection cannot be fully excluded.");
  }
  return unique(out).slice(0, 5);
}

export function runDiagnosis(rawInput) {
  const ctx = normalizeInput(rawInput);
  const frameworks = detectFrameworks(ctx);
  const issues = collectIssues(ctx).sort((a, b) => b.confidence - a.confidence);
  const primary = issues[0] || insufficientIssue(ctx);
  const contributing = issues
    .filter((i) => i !== primary)
    .slice(0, 3)
    .map((i) => ({ category: i.category, label: i.label, confidence: i.confidence, note: i.title }));

  const fix = buildFix({ ctx, issue: primary, frameworks });
  const meta = categoryMeta(primary.category);

  return {
    version: "1.0",
    category: primary.category,
    category_label: meta.label,
    severity: primary.severity,
    stage: primary.stage,
    stage_note: primary.stage_note,
    confidence: primary.confidence,
    title: primary.title,
    root_cause: primary.root_cause,
    explanation: primary.explanation,
    plain: primary.plain,
    responsible_layer: primary.layer,
    file_to_inspect: fix.file || primary.file || "n/a",
    evidence: primary.evidence || [],
    contributing,
    config_changes: fix.config_changes?.length ? fix.config_changes : primary.config_changes || [],
    original_code: fix.original_code || "",
    corrected_code: fix.corrected_code || "",
    code_language: fix.language || "text",
    changes: fix.changes || [],
    alternative_causes: alternatives(primary, contributing, ctx),
    verification_steps: unique([...(primary.verification_steps || []), ...(fix.verification_steps || [])]),
    follow_up_questions: unique(primary.follow_up_questions || []),
    frameworks: {
      frontend: frameworks.frontend,
      backend: frameworks.backend,
      frontend_detected: frameworks.frontendDetected,
      backend_detected: frameworks.backendDetected,
    },
    request_summary: {
      method: ctx.method,
      api_url: ctx.apiUrl,
      status: ctx.status,
      frontend_origin: ctx.frontendOrigin,
      backend_origin: ctx.backendOrigin,
    },
    ai: { used: false },
    generated_at: new Date().toISOString(),
  };
}

export function sanitizedEvidence(ctx) {
  return {
    console_error: redactText(ctx.message),
    request: {
      method: ctx.method,
      url: ctx.apiUrl,
      path: ctx.apiPath,
      status_code: ctx.status,
      frontend_origin: ctx.frontendOrigin,
      backend_origin: ctx.backendOrigin,
    },
    request_headers: redactHeaders(ctx.reqHeaders.raw),
    response_headers: redactHeaders(ctx.resHeaders.raw),
    request_payload: redactText(ctx.payload).slice(0, 1200),
    frontend_code: redactText(ctx.frontendCode).slice(0, 4000),
    backend_code: redactText(ctx.backendCode).slice(0, 4000),
    detected_frameworks: {
      frontend: ctx.frontendFramework,
      backend: ctx.backendFramework,
    },
    screenshot_supplied: !!ctx.screenshotUri,
  };
}

export function buildAiPrompt(ctx, rule) {
  const evidence = sanitizedEvidence(ctx);
  return `You are the AI diagnosis stage of CORSFIXER, a developer tool that diagnoses failing browser API requests.

A deterministic rule engine has already classified the failure. Your job is to explain it precisely and produce the corrected code for the developer's own framework. Do not re-classify the error, and never contradict the rule verdict unless the evidence makes it impossible.

RULE ENGINE VERDICT
category: ${rule.category}
severity: ${rule.severity}
confidence: ${rule.confidence}
failure stage: ${rule.stage} (${rule.stage_note})
detected backend framework: ${rule.frameworks.backend}
detected frontend framework: ${rule.frameworks.frontend}
working hypothesis: ${rule.title}
rule root cause: ${rule.root_cause}

EVIDENCE (already redacted — no secrets, no cookies, no tokens)
${JSON.stringify(evidence, null, 2)}

RULES YOU MUST FOLLOW
1. Never invent a header, status code, framework, file name or line of code that the evidence does not support. If something is missing, say it is missing in follow_up_questions instead of assuming.
2. Produce corrected code for the detected backend framework, in that framework's real syntax and file name. If the framework could not be detected, produce the minimal generic contract and say which framework you assumed.
3. Never recommend disabling browser security, using --disable-web-security, setting Access-Control-Allow-Origin: * together with credentials, or reflecting any Origin without an allow-list.
4. Explain in plain language for a developer who is still learning the basics: one short paragraph, no jargon without a definition.
5. verification_steps must be concrete, observable actions (what to click, what to expect in the Network tab).
6. If the evidence is insufficient for a confident answer, put the specific missing facts in follow_up_questions (max 3) and keep root_cause honest.

Respond with JSON only, matching the schema exactly.`;
}

export const AI_SCHEMA = {
  type: "object",
  properties: {
    root_cause: { type: "string", description: "One precise sentence naming the root cause." },
    explanation: { type: "string", description: "Technical explanation, 2-4 sentences, tied to the supplied evidence." },
    plain_language: { type: "string", description: "One short paragraph a junior developer understands." },
    responsible_layer: { type: "string", description: "e.g. Backend · CORS middleware" },
    file_to_inspect: { type: "string" },
    config_changes: { type: "array", items: { type: "string" } },
    corrected_code: { type: "string", description: "Complete corrected file, real syntax." },
    code_language: { type: "string", description: "javascript | python | java | php | csharp | text" },
    changes: {
      type: "array",
      items: {
        type: "object",
        properties: { change: { type: "string" }, why: { type: "string" } },
        required: ["change", "why"],
      },
    },
    alternative_causes: { type: "array", items: { type: "string" } },
    verification_steps: { type: "array", items: { type: "string" } },
    follow_up_questions: { type: "array", items: { type: "string" } },
  },
  required: [
    "root_cause",
    "explanation",
    "plain_language",
    "responsible_layer",
    "file_to_inspect",
    "config_changes",
    "corrected_code",
    "code_language",
    "changes",
    "alternative_causes",
    "verification_steps",
    "follow_up_questions",
  ],
};

export function mergeAi(rule, ai) {
  if (!ai || typeof ai !== "object") return rule;
  const merged = { ...rule, ai: { used: true } };
  if (ai.root_cause) merged.root_cause = ai.root_cause;
  if (ai.explanation) merged.explanation = ai.explanation;
  if (ai.plain_language) merged.plain = ai.plain_language;
  if (ai.responsible_layer) merged.responsible_layer = ai.responsible_layer;
  if (ai.file_to_inspect) merged.file_to_inspect = ai.file_to_inspect;
  if (Array.isArray(ai.config_changes) && ai.config_changes.length) merged.config_changes = ai.config_changes;
  if (ai.corrected_code && ai.corrected_code.trim().length > 40) {
    merged.corrected_code = ai.corrected_code;
    merged.code_language = ai.code_language || rule.code_language;
  }
  if (Array.isArray(ai.changes) && ai.changes.length) merged.changes = ai.changes;
  if (Array.isArray(ai.alternative_causes) && ai.alternative_causes.length) {
    merged.alternative_causes = unique([...ai.alternative_causes, ...rule.alternative_causes]).slice(0, 5);
  }
  if (Array.isArray(ai.verification_steps) && ai.verification_steps.length) {
    merged.verification_steps = unique([...ai.verification_steps, ...rule.verification_steps]);
  }
  if (Array.isArray(ai.follow_up_questions)) {
    merged.follow_up_questions = unique(ai.follow_up_questions).slice(0, 3);
  }
  return merged;
}

export function buildAssistantContext(input, diagnosis) {
  if (!diagnosis) return "";
  const d = diagnosis;
  return [
    `Diagnosis: ${d.category_label} (${d.category})`,
    `Severity: ${d.severity} · confidence ${Math.round((d.confidence || 0) * 100)}%`,
    `Failure stage: ${d.stage} (${d.stage_note || ""})`,
    `Responsible layer: ${d.responsible_layer}`,
    `File to inspect: ${d.file_to_inspect}`,
    `Root cause: ${d.root_cause}`,
    `Evidence: ${(d.evidence || []).map((e) => `${e.label}=${e.value}`).join(" | ")}`,
    `Request: ${d.request_summary?.method || ""} ${d.request_summary?.api_url || ""} (status ${d.request_summary?.status ?? "unknown"})`,
    `Frameworks: frontend ${d.frameworks?.frontend}, backend ${d.frameworks?.backend}`,
    `Recommended changes: ${(d.config_changes || []).join("; ")}`,
    `Verification: ${(d.verification_steps || []).join("; ")}`,
    input?.error_message ? `Console error: ${redactText(String(input.error_message)).slice(0, 800)}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}