import { useState } from "react";
import { Loader2, RefreshCw, ShieldCheck, Wrench } from "lucide-react";
import CodeEditor from "@/components/ui/code-editor";
import { cn } from "@/lib/utils";
import { VERIFICATION_META } from "@/lib/diagnosis-meta";

export default function VerifyPanel({
  status,
  retestCount,
  previous,
  current,
  onApply,
  onRetest,
  busy,
}) {
  const [consoleError, setConsoleError] = useState("");
  const [statusCode, setStatusCode] = useState("");
  const [resHeaders, setResHeaders] = useState("");
  const meta = VERIFICATION_META[status] || VERIFICATION_META.unverified;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-md border border-border bg-card/60 p-3">
        <span className={cn("mono rounded px-2 py-1 text-[10px] uppercase tracking-[0.12em]", meta.bg, meta.tone)}>
          {meta.label}
        </span>
        <span className="mono text-[10.5px] uppercase tracking-[0.1em] text-muted-foreground">
          retests: {retestCount || 0}
        </span>
        <button
          type="button"
          onClick={() => onApply?.()}
          disabled={busy}
          className="mono ml-auto flex items-center gap-1.5 rounded border border-border bg-secondary/60 px-2.5 py-1.5 text-[10.5px] uppercase tracking-[0.1em] text-foreground transition-colors hover:bg-secondary disabled:opacity-50"
        >
          <Wrench className="h-3 w-3" /> mark fix applied
        </button>
      </div>

      <div className="rounded-md border border-border bg-card/60 p-3">
        <h3 className="mono flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          <RefreshCw className="h-3 w-3" /> retest the same request
        </h3>
        <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
          Re-run the diagnosis with fresh evidence. Nothing is marked resolved because code was
          copied — only a changed result counts.
        </p>

        <div className="mt-3 space-y-2.5">
          <CodeEditor
            label="new console output"
            value={consoleError}
            onChange={setConsoleError}
            placeholder="Leave empty if the console is now clean"
            minHeight={70}
          />
          <div className="grid gap-2.5 sm:grid-cols-[120px_minmax(0,1fr)]">
            <div>
              <label className="mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">status</label>
              <input
                value={statusCode}
                onChange={(e) => setStatusCode(e.target.value.replace(/[^0-9]/g, "").slice(0, 3))}
                placeholder="200"
                inputMode="numeric"
                className="mono mt-1 h-9 w-full rounded-md border border-border bg-[#0A0E18] px-2.5 text-[13px] text-foreground outline-none focus:border-accent/60"
              />
            </div>
            <CodeEditor
              label="new response headers"
              value={resHeaders}
              onChange={setResHeaders}
              placeholder={"access-control-allow-origin: http://localhost:5173"}
              minHeight={70}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => onRetest?.({ consoleError, statusCode, resHeaders })}
          disabled={busy}
          className="display mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-md bg-primary text-[11.5px] font-semibold uppercase tracking-[0.1em] text-primary-foreground transition-colors hover:bg-[#60a5fa] disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ShieldCheck className="h-3.5 w-3.5" />}
          {busy ? "re-tracing…" : "retest request"}
        </button>
      </div>

      {previous ? (
        <div className="overflow-hidden rounded-md border border-border">
          <div className="mono border-b border-border bg-[#0A0E18] px-3 py-2 text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
            previous vs new evidence
          </div>
          <table className="w-full border-collapse text-left">
            <tbody>
              {[
                { label: "category", before: previous.category_label, after: current?.category_label },
                { label: "severity", before: previous.severity, after: current?.severity },
                { label: "confidence", before: `${Math.round((previous.confidence || 0) * 100)}%`, after: current ? `${Math.round((current.confidence || 0) * 100)}%` : "—" },
                { label: "file", before: previous.file_to_inspect, after: current?.file_to_inspect },
              ].map((row) => (
                <tr key={row.label} className="border-t border-border/70">
                  <td className="mono px-3 py-2 text-[10.5px] uppercase tracking-[0.08em] text-muted-foreground">{row.label}</td>
                  <td className="mono px-3 py-2 text-[11.5px] text-muted-foreground line-through">{String(row.before ?? "—")}</td>
                  <td className="mono px-3 py-2 text-[11.5px] text-foreground">{String(row.after ?? "—")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <div className="rounded-md border border-border bg-[#0A0E18] p-3">
        <h3 className="mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          still failing? the next facts to collect
        </h3>
        <ul className="mt-2 space-y-1.5">
          {(current?.follow_up_questions?.length ? current.follow_up_questions : [
            "The status code of the failing request in DevTools → Network.",
            "The response headers on that same request.",
            "Whether the request is OPTIONS or the real method.",
          ]).map((q, i) => (
            <li key={i} className="text-[12px] leading-relaxed text-foreground/80">· {q}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}