import { cn } from "@/lib/utils"

export function SummaryCard({ title, value, change, trend }) {
  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        {change && (
          <span className={cn("text-sm font-medium", trend === "up" ? "text-green-foreground" : "text-destructive-foreground")}>
            {trend === "up" ? "▲" : "▼"} {change}%
          </span>
        )}
      </div>
    </div>
  )
}

SummaryCard.displayName = "SummaryCard"

export default SummaryCard
