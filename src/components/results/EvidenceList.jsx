export function EvidenceList({ evidence = [] }) {
  return (
    <div className="space-y-2">
      {evidence.map((item, i) => (
        <div key={i} className="flex items-start gap-3 p-3 border rounded-lg bg-card">
          <div className="flex-shrink-0 mt-1">
            <span className="text-muted-foreground">{i + 1}</span>
          </div>
          <div className="flex-1">
            <p className="text-sm">{item.message || item}</p>
            {item.details && (
              <p className="text-xs text-muted-foreground mt-1">{item.details}</p>
            )}
          </div>
        </div>
      ))}
      {evidence.length === 0 && (
        <p className="text-sm text-muted-foreground">No evidence available</p>
      )}
    </div>
  )
}

export default EvidenceList
