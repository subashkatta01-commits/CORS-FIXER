import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AlertCircle, LoaderCircle, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import AppHeader from "@/components/layout/AppHeader";
import ApiDetails from "@/components/dashboard/ApiDetails";
import Field, { inputClass } from "@/components/dashboard/Field";
import ScenarioBar from "@/components/dashboard/ScenarioBar";
import FixPanel from "@/components/results/FixPanel";
import { runAnalysis } from "@/lib/server-fns";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

const INITIAL_FORM = {
  message: "",
  api_url: "",
  frontend_origin: "",
  backend_origin: "",
  http_method: "GET",
  status_code: "",
  request_headers: "{}",
  response_headers: "{}",
  payload: "",
  frontend_code: "",
  backend_code: "",
  frontend_framework: "unknown",
  backend_framework: "unknown",
};

function parseHeaders(value, label) {
  const headers = JSON.parse(value || "{}");
  if (!headers || typeof headers !== "object" || Array.isArray(headers)) {
    throw new Error(`${label} must be a JSON object.`);
  }
  return headers;
}

function scenarioForm(scenario) {
  const evidence = scenario.evidence;
  return {
    ...INITIAL_FORM,
    message: evidence.message || "",
    api_url: evidence.apiUrl || "",
    frontend_origin: evidence.frontendOrigin || "",
    backend_origin: evidence.backendOrigin || "",
    http_method: evidence.method || "GET",
    status_code: evidence.status == null ? "" : String(evidence.status),
    request_headers: JSON.stringify(evidence.requestHeaders || {}, null, 2),
    response_headers: JSON.stringify(evidence.responseHeaders || {}, null, 2),
    payload: evidence.payload || "",
    frontend_code: evidence.frontendCode || "",
    backend_code: evidence.backendCode || "",
    frontend_framework: evidence.frontendFramework || "unknown",
    backend_framework: evidence.backendFramework || "unknown",
  };
}

function Dashboard() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [activeScenario, setActiveScenario] = useState(null);
  const [diagnosis, setDiagnosis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");
  const resultRef = useRef(null);

  useEffect(() => {
    if (diagnosis) {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [diagnosis]);

  function setField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setActiveScenario(null);
    setDiagnosis(null);
    setError("");
  }

  function handleScenarioPick(scenario) {
    setForm(scenarioForm(scenario));
    setActiveScenario(scenario.id);
    setDiagnosis(null);
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsAnalyzing(true);
    setDiagnosis(null);
    setError("");

    try {
      const evidence = {
        message: form.message,
        apiUrl: form.api_url,
        frontendOrigin: form.frontend_origin,
        backendOrigin: form.backend_origin,
        method: form.http_method,
        status: form.status_code === "" ? null : Number(form.status_code),
        requestHeaders: parseHeaders(form.request_headers, "Request headers"),
        responseHeaders: parseHeaders(form.response_headers, "Response headers"),
        payload: form.payload,
        frontendCode: form.frontend_code,
        backendCode: form.backend_code,
        frontendFramework: form.frontend_framework,
        backendFramework: form.backend_framework,
      };
      const result = await runAnalysis({ data: evidence });
      if (!result?.diagnosis) {
        throw new Error("The diagnosis service did not return a result.");
      }
      setDiagnosis(result.diagnosis);
    } catch (analysisError) {
      setError(analysisError instanceof Error ? analysisError.message : "Diagnosis failed.");
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20 text-foreground">
      <AppHeader />
      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-8">
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
              Debugging dashboard
            </p>
            <h1 className="display mt-2 text-2xl font-semibold tracking-tight sm:text-[28px]">
              Describe the failing request
            </h1>
          </div>
          <p className="max-w-xl text-[12px] leading-relaxed text-muted-foreground">
            Rules run first. The model explains second. Partial evidence is fine — a low confidence
            score is an honest answer, not a failure.
          </p>
        </div>

        <ScenarioBar activeId={activeScenario} onPick={handleScenarioPick} />

        {activeScenario ? (
          <div
            className="mt-3 flex items-start gap-2 rounded-md border border-accent/30 bg-accent/10 px-3 py-2.5 text-[12px]"
            role="status"
          >
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{form.message}</span>
          </div>
        ) : null}

        {error ? (
          <div
            className="mt-3 flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2.5 text-[12px] text-destructive-foreground"
            role="alert"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        ) : null}

        <form id="diagnostic-form" onSubmit={handleSubmit} className="mt-3 space-y-4">
          <section className="panel space-y-4 p-4 sm:p-5">
            <Field label="Console error message" hint="what the browser reported">
              <textarea
                className={`${inputClass} h-auto min-h-16 resize-y py-2`}
                value={form.message}
                onChange={(event) => setField("message", event.target.value)}
                placeholder="Paste the console error or describe what failed..."
                rows={2}
              />
            </Field>

            <ApiDetails
              form={{
                api_url: form.api_url,
                frontend_origin: form.frontend_origin,
                backend_origin: form.backend_origin,
                http_method: form.http_method,
                status_code: form.status_code,
                frontend_framework: form.frontend_framework,
                backend_framework: form.backend_framework,
              }}
              setField={setField}
            />

            <details className="rounded-md border border-border bg-card/40 p-3">
              <summary className="mono cursor-pointer text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Additional evidence
              </summary>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <Field label="Request headers" hint="JSON object">
                  <textarea
                    className={`${inputClass} h-auto min-h-24 resize-y py-2 font-mono text-[11px]`}
                    value={form.request_headers}
                    onChange={(event) => setField("request_headers", event.target.value)}
                    spellCheck={false}
                  />
                </Field>
                <Field label="Response headers" hint="JSON object">
                  <textarea
                    className={`${inputClass} h-auto min-h-24 resize-y py-2 font-mono text-[11px]`}
                    value={form.response_headers}
                    onChange={(event) => setField("response_headers", event.target.value)}
                    spellCheck={false}
                  />
                </Field>
                <Field label="Request payload">
                  <textarea
                    className={`${inputClass} h-auto min-h-20 resize-y py-2`}
                    value={form.payload}
                    onChange={(event) => setField("payload", event.target.value)}
                    placeholder="Optional request body"
                  />
                </Field>
                <Field label="Frontend code">
                  <textarea
                    className={`${inputClass} h-auto min-h-20 resize-y py-2 font-mono text-[11px]`}
                    value={form.frontend_code}
                    onChange={(event) => setField("frontend_code", event.target.value)}
                    placeholder="Optional fetch/axios code"
                    spellCheck={false}
                  />
                </Field>
                <Field label="Backend code">
                  <textarea
                    className={`${inputClass} h-auto min-h-20 resize-y py-2 font-mono text-[11px]`}
                    value={form.backend_code}
                    onChange={(event) => setField("backend_code", event.target.value)}
                    placeholder="Optional server CORS configuration"
                    spellCheck={false}
                  />
                </Field>
              </div>
            </details>
          </section>
        </form>

        {diagnosis ? (
          <section ref={resultRef} className="panel mt-6 scroll-mt-24 space-y-5 p-4 sm:p-6" aria-live="polite">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
                  Diagnosis complete
                </p>
                <h2 className="display mt-1 text-xl font-semibold">{diagnosis.title}</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">{diagnosis.category_label}</Badge>
                <Badge variant={diagnosis.severity === "critical" ? "destructive" : "secondary"}>
                  {diagnosis.severity}
                </Badge>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-md border border-border bg-[#0A0E18] p-3">
                <p className="mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground">Root cause</p>
                <p className="mt-1 text-[12px] leading-relaxed">{diagnosis.root_cause}</p>
              </div>
              <div className="rounded-md border border-border bg-[#0A0E18] p-3">
                <p className="mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground">Failure stage</p>
                <p className="mt-1 text-[12px]">{diagnosis.stage_note}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  Confidence: {Math.round((diagnosis.confidence || 0) * 100)}%
                </p>
              </div>
              <div className="rounded-md border border-border bg-[#0A0E18] p-3">
                <p className="mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground">Plain-language explanation</p>
                <p className="mt-1 text-[12px] leading-relaxed">{diagnosis.plain || diagnosis.explanation}</p>
              </div>
            </div>
            <details className="rounded-md border border-border bg-card/40 p-3">
              <summary className="mono cursor-pointer text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Recommended fix and verification
              </summary>
              <div className="mt-4">
                <FixPanel diagnosis={diagnosis} />
              </div>
            </details>
          </section>
        ) : null}
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-[#0B0F19]/95 px-3 py-2 backdrop-blur-xl">
        <div className="mx-auto max-w-[1440px]">
          <button
            type="submit"
            form="diagnostic-form"
            disabled={isAnalyzing}
            className="display flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary text-[12px] font-semibold uppercase tracking-[0.1em] text-primary-foreground shadow-[0_0_18px_rgba(59,130,246,0.22)] transition-colors hover:bg-[#60a5fa] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isAnalyzing ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Analyzing diagnostic data
              </>
            ) : (
              <>▷ Analyze diagnostic data</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
