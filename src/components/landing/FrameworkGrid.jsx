import { MonitorSmartphone, Server } from "lucide-react";

const FRONTEND = ["React", "Next.js", "Angular", "Vue", "JavaScript"];
const BACKEND = ["Express.js", "Django", "Flask", "FastAPI", "Spring Boot", "Laravel", "ASP.NET Core"];

function Column({ icon: Icon, title, note, items }) {
  return (
    <div className="rounded-md border border-border bg-card/60 p-5">
      <div className="flex items-center gap-2.5">
        <Icon className="h-4 w-4 text-primary" strokeWidth={1.75} />
        <h3 className="display text-[13px] font-semibold uppercase tracking-[0.14em] text-foreground">{title}</h3>
      </div>
      <p className="mt-2 text-[12.5px] text-muted-foreground">{note}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((name) => (
          <li
            key={name}
            className="mono rounded border border-border bg-secondary/50 px-2 py-1 text-[11px] font-medium text-foreground/85"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FrameworkGrid() {
  return (
    <section className="border-y border-border bg-[#0D111D]/60">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">Coverage</p>
            <h2 className="display mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-[28px]">
              Eleven stacks, one diagnosis
            </h2>
          </div>
          <p className="max-w-sm text-[13px] leading-relaxed text-muted-foreground">
            The detector reads your snippets to confirm the framework before generating a fix — so
            the file name and middleware are the ones you actually have.
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <Column
            icon={MonitorSmartphone}
            title="Frontend"
            note="Used to spot where the request originates and which client is sending it."
            items={FRONTEND}
          />
          <Column
            icon={Server}
            title="Backend"
            note="Used to name the config file, the middleware order and the exact code change."
            items={BACKEND}
          />
        </div>
      </div>
    </section>
  );
}