import * as React from "react"
import { cn } from "@/lib/utils"

const CodeEditor = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex w-full flex-col rounded-md border border-border bg-background p-4 font-mono text-sm",
      className,
    )}
    {...props}
  />
))
CodeEditor.displayName = "CodeEditor"

export { CodeEditor }
