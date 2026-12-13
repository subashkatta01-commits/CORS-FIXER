import { useState } from "react";
import { Check, FileCode2, Layers, ListChecks, Wrench } from "lucide-react";
import { CodeBlock } from "@/components/ui/code-block";

function Bullets({ items, icon: Icon, title }) {
  if (!items?.length) return null;
  return (
    <div>
      <h3 className="mono flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
        <Icon className="h-3 w-3" /> {title}
      </h3>
      <ul className="mt-2 space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-[12.5px] leading-relaxed text-foreground/85">
            <span className="mono mt-0.5 text-[10px] text-accent">{String(i + 1).padStart(2, "0")}</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FixPanel({ diagnosis }) {
  const [checked, setChecked] = useState({});

  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-3">
        {[
          { label: "file to open", value: diagnosis.file_to_inspect, icon: FileCode2 },
          { label: "responsible layer", value: diagnosis.responsible_layer, icon: Layers },
          { label: "language", value: diagnosis.code_language, icon: Wrench },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-md border border-border bg-[#0A0E18] p-2.5">
            <p className="mono flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.12em] text-muted-foreground">
              <Icon className="h-3 w-3" /> {label}
            </p>
            <p className="mono mt-1 break-words text-[12px] text-foreground">{value || "—"}</p>
          </div>
        ))}
      </div>

      <Bullets items={diagnosis.config_changes} icon={ListChecks} title="configuration changes" />

      {diagnosis.original_code ? (
        <div className="grid gap-3 xl:grid-cols-2">
          <CodeBlock code={diagnosis.original_code} language={diagnosis.code_language} label="current / before" maxHeight={320} />
          <CodeBlock code={diagnosis.corrected_code} language={diagnosis.code_language} label="corrected" maxHeight={320} />
        </div>
      ) : (
        <CodeBlock code={diagnosis.corrected_code} language={diagnosis.code_language} label="corrected" maxHeight={320} />
      )}

      {diagnosis.changes?.length ? (
        <div>
          <h3 className="mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            what each change does
          </h3>
          <ul className="mt-2 space-y-2">
            {diagnosis.changes.map((c, i) => (
              <li key={i} className="rounded-md border border-border bg-card/50 p-2.5">
                <p className="text-[12.5px] font-medium text-foreground">{c.change}</p>
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">{c.why}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {diagnosis.verification_steps?.length ? (
        <div>
          <h3 className="mono flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            <ListChecks className="h-3 w-3" /> verification checklist
          </h3>
          <ul className="mt-2 space-y-1.5">
            {diagnosis.verification_steps.map((step, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setChecked((prev) => ({ ...prev, [i]: !prev[i] }))}
                  className="flex w-full items-start gap-2 rounded border border-border bg-[#0A0E18] px-2.5 py-2 text-left transition-colors hover:border-accent/40"
                >
                  <span
                    className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-sm border ${
                      checked[i] ? "border-[#10B981] bg-[#10B981]/20" : "border-border"
                    }`}
                  >
                    {checked[i] ? <Check className="h-2.5 w-2.5 text-[#10B981]" strokeWidth={3} /> : null}
                  </span>
                  <span className={`text-[12px] leading-relaxed ${checked[i] ? "text-muted-foreground line-through" : "text-foreground/85"}`}>
                    {step}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mono mt-2 text-[10px] text-[#4E5B78]">
            Copying the code does not mark this resolved — the retest does.
          </p>
        </div>
      ) : null}

      {diagnosis.alternative_causes?.length ? (
        <div className="rounded-md border border-border bg-card/50 p-3">
          <h3 className="mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            other explanations that fit this evidence
          </h3>
          <ul className="mt-2 space-y-1">
            {diagnosis.alternative_causes.map((a, i) => (
              <li key={i} className="text-[12px] leading-relaxed text-muted-foreground">
                · {a}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}