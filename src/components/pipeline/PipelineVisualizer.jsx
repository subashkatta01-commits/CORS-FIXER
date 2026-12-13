export function PipelineVisualizer({ steps = [] }) {
  return (
    <div className="flex flex-col gap-4">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-4 border-b border-border pb-4 last:border-0">
          <div className="w-8 h-8 rounded-full flex items-center justify-center font-medium text-xs">
            {i + 1}
          </div>
          <div className="flex-1">
            <h4 className="font-medium">{step.name}</h4>
            <p className="text-xs text-muted-foreground">{step.status}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default PipelineVisualizer
