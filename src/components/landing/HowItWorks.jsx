const STEPS = [
  {
    n: "01",
    title: "Capture the failure",
    body: "Paste the console error and network details into the debugger. The extension starter can save your app URL and open CORSFIXER.",
  },
  {
    n: "02",
    title: "Rules run first",
    body: "Nine detectors classify the failure, score the evidence and locate the layer that broke.",
  },
  {
    n: "03",
    title: "AI explains the fix",
    body: "A structured model pass turns the evidence into a root cause, the file to open and corrected code.",
  },
  {
    n: "04",
    title: "Verify it is gone",
    body: "Apply the change, retest, and compare the new evidence with the old snapshot before calling it fixed.",
  },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_1.15fr]">
        <div>
          <p className="mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">How it works</p>
          <h2 className="display mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-[28px]">
            From a red console line to a verified fix
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Built for people still learning the basics: every result is written twice — once in
            precise engineering terms, once in a sentence that says what it means for your app.
          </p>
        </div>
        <ol className="relative space-y-4 border-l border-border pl-6">
          {STEPS.map((s) => (
            <li key={s.n} className="relative">
              <span className="absolute -left-[31px] top-1 flex h-3 w-3 items-center justify-center rounded-full border border-accent/60 bg-background">
                <span className="h-1 w-1 rounded-full bg-accent" />
              </span>
              <div className="rounded-md border border-border bg-card/60 p-4">
                <div className="flex items-baseline gap-3">
                  <span className="mono text-[11px] font-semibold text-accent">{s.n}</span>
                  <h3 className="display text-[14px] font-semibold text-foreground">{s.title}</h3>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}