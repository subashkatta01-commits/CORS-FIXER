import * as React from "react"
import { cn } from "@/lib/utils"

const ResponsiveImage = React.forwardRef(({ className, ...props }, ref) => (
  <img
    ref={ref}
    className={cn("max-w-full h-auto rounded-lg", className)}
    {...props}
  />
))
ResponsiveImage.displayName = "ResponsiveImage"

export { ResponsiveImage }
