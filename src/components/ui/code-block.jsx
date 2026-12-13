import * as React from "react"
import { cn } from "@/lib/utils"

const CodeBlock = React.forwardRef(
  ({ className, code, language, label, maxHeight, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("w-full overflow-hidden rounded-md border border-border bg-[#0A0E18]", className)}
      {...props}
    >
      {label ? (
        <div className="border-b border-border px-3 py-2">
          <span className="mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{label}</span>
          {language ? <span className="mono ml-2 text-[10px] text-muted-foreground/70">{language}</span> : null}
        </div>
      ) : null}
      <pre className="overflow-auto p-3 font-mono text-[12px] leading-relaxed" style={maxHeight ? { maxHeight } : undefined}>
        <code>{code ?? children ?? ""}</code>
      </pre>
    </div>
  ),
)
CodeBlock.displayName = "CodeBlock"

export { CodeBlock }
