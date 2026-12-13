import Field, { inputClass } from "./Field";
import { BACKEND_FRAMEWORKS, FRONTEND_FRAMEWORKS } from "@/lib/diagnosis-meta";
import { cn } from "@/lib/utils";

const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"];

export default function ApiDetails({ form, setField }) {
  return (
    <div className="space-y-3.5">
      <Field label="API URL" hint="the failing request">
        <input
          className={inputClass}
          value={form.api_url}
          onChange={(e) => setField("api_url", e.target.value)}
          placeholder="https://api.example.com/api/products"
          inputMode="url"
        />
      </Field>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Frontend origin" hint="where the page runs">
          <input
            className={inputClass}
            value={form.frontend_origin}
            onChange={(e) => setField("frontend_origin", e.target.value)}
            placeholder="http://localhost:5173"
            inputMode="url"
          />
        </Field>
        <Field label="Backend origin" hint="the API host">
          <input
            className={inputClass}
            value={form.backend_origin}
            onChange={(e) => setField("backend_origin", e.target.value)}
            placeholder="http://localhost:4000"
            inputMode="url"
          />
        </Field>
      </div>

      <Field label="HTTP method">
        <div className="grid grid-cols-5 gap-1">
          {METHODS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setField("http_method", m)}
              className={cn(
                "mono h-8 rounded border text-[10.5px] font-semibold tracking-[0.06em] transition-colors",
                form.http_method === m
                  ? "border-primary/70 bg-primary/15 text-foreground"
                  : "border-border bg-[#0A0E18] text-muted-foreground hover:border-border hover:text-foreground",
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </Field>

      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Status code" hint="optional">
          <input
            className={inputClass}
            value={form.status_code}
            onChange={(e) => setField("status_code", e.target.value.replace(/[^0-9]/g, "").slice(0, 3))}
            placeholder="404"
            inputMode="numeric"
          />
        </Field>
        <Field label="Frontend">
          <select
            className={inputClass}
            value={form.frontend_framework}
            onChange={(e) => setField("frontend_framework", e.target.value)}
          >
            {FRONTEND_FRAMEWORKS.map((f) => (
              <option key={f.value} value={f.value} className="bg-[#0A0E18]">
                {f.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Backend">
          <select
            className={inputClass}
            value={form.backend_framework}
            onChange={(e) => setField("backend_framework", e.target.value)}
          >
            {BACKEND_FRAMEWORKS.map((f) => (
              <option key={f.value} value={f.value} className="bg-[#0A0E18]">
                {f.label}
              </option>
            ))}
          </select>
        </Field>
      </div>
    </div>
  );
}