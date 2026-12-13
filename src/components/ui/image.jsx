import * as React from "react"
import { cn } from "@/lib/utils"

const Image = React.forwardRef(({ className, ...props }, ref) => (
  <img
    ref={ref}
    className={cn("rounded-xl bg-muted", className)}
    {...props}
  />
))
Image.displayName = "Image"

export { Image }
