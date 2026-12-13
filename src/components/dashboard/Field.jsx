export default function Field({ label, hint, children, className = "", htmlFor }) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={htmlFor} className="mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          {label}
        </label>
        {hint ? <span className="mono text-[9.5px] text-[#4E5B78]">{hint}</span> : null}
      </div>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

export const inputClass =
  "h-9 w-full rounded-md border border-border bg-[#0A0E18] px-2.5 text-[13px] text-foreground outline-none transition-colors placeholder:text-[#4A5674] focus:border-accent/60 focus:ring-1 focus:ring-accent/30";