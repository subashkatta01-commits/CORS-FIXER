export function DiagnosticStage({ title, status, onAction }) {
  const statusColors = {
    pending: "bg-muted text-muted-foreground",
    success: "bg-green/10 text-green-foreground border-green/20",
    error: "bg-destructive/10 text-destructive-foreground border-destructive/20",
  }

  return (
    <div className="flex items-center gap-4 p-4 border rounded-lg bg-card">
      <div className="w-8 h-8 rounded-full flex items-center justify-center font-medium text-xs">
        {status === "success" ? "✓" : status === "error" ? "✕" : "○"}
      </div>
      <div className="flex-1">
        <h3 className="font-medium">{title}</h3>
        <p className="text-xs text-muted-foreground">
          {status === "pending" ? "Waiting to run..." : status === "success" ? "Completed successfully" : "Error encountered"}
        </p>
      </div>
      {onAction && (
        <button
          onClick={onAction}
          className={statusColors[status] || statusColors.pending}
        >
          {status === "pending" ? "Run" : status === "success" ? "View" : "Retry"}
        </button>
      )}
    </div>
  )
}

export default DiagnosticStage
