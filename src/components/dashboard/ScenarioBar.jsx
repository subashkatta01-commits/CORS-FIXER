import { Zap } from "lucide-react";
import { SCENARIOS } from "@/lib/scenarios";
import { cn } from "@/lib/utils";

export default function ScenarioBar({ activeId, onPick }) {
  return (
    <div className="rounded-md border border-border bg-card/60 p-2.5">
      <div className="flex items-center gap-2">
        <Zap className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
        <span className="mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          Demo scenarios
        </span>
        <span className="mono ml-auto hidden text-[9.5px] text-[#4E5B78] sm:block">
          real evidence, computed live
        </span>
      </div>
      <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto pb-0.5">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onPick(s)}
            title={s.hint}
            data-testid={`scenario-${s.id}`}
            className={cn(
              "mono shrink-0 rounded border px-2 py-1 text-[10.5px] transition-colors",
              activeId === s.id
                ? "border-accent/60 bg-accent/15 text-foreground"
                : "border-border bg-[#0A0E18] text-muted-foreground hover:border-accent/40 hover:text-foreground",
            )}
          >
            {s.short}
          </button>
        ))}
      </div>
    </div>
  );
}