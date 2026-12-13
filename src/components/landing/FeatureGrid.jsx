import {
  CheckCircle2,
  GitBranch,
  MessageSquareCode,
  Network,
  Puzzle,
  ShieldAlert,
} from "lucide-react";

const FEATURES = [
  {
    icon: ShieldAlert,
    title: "Know what actually broke",
    body: "“Failed to fetch” hides five different problems. The engine separates CORS rejection from a dead server, a 401, a timeout or a mixed-content block — and says which evidence proved it.",
    tag: "Detection",
  },
  {
    icon: Network,
    title: "Evidence, not guesses",
    body: "Every verdict carries a confidence score built from the headers, status codes and console text you supplied. Missing evidence lowers the score instead of inventing an answer.",
    tag: "Confidence",
  },
  {
    icon: GitBranch,
    title: "Framework-aware fixes",
    body: "Fixes are generated for Express, Django, Flask, FastAPI, Spring Boot, Laravel and ASP.NET Core — with the file to open, the original lines and the corrected code.",
    tag: "Fix generator",
  },
  {
    icon: Puzzle,
    title: "Extension starter",
    body: "Set up the bundled Manifest V3 extension to save your CORSFIXER app URL and open the debugger. Automatic request capture is not available yet.",
    tag: "Extension",
  },
  {
    icon: CheckCircle2,
    title: "Verification loop",
    body: "Mark a fix applied, retest the same request, and compare the two evidence snapshots. Only a changed response marks the issue resolved.",
    tag: "Verification",
  },
  {
    icon: MessageSquareCode,
    title: "Assistant on your evidence",
    body: "The chat assistant answers with your analysis in context — no generic CORS lecture, just what to change in your file, explained in plain language.",
    tag: "AI",
  },
];

export default function FeatureGrid() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24">
      <div className="max-w-2xl">
        <p className="mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">Capabilities</p>
        <h2 className="display mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-[28px]">
          A diagnosis engine, not an error chatbot
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Nine rule modules run before any AI does. The model is only asked to explain and
          generate code from evidence that already exists.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, body, tag }) => (
          <article
            key={title}
            className="group rounded-md border border-border bg-card/70 p-5 transition-colors hover:border-accent/40 hover:bg-card"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-secondary/70 text-accent">
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </span>
              <span className="mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{tag}</span>
            </div>
            <h3 className="display mt-4 text-[15px] font-semibold text-foreground">{title}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}