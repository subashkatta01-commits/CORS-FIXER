import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"
import { cn } from "@/lib/utils"

const Switch = React.forwardRef(({ className, ...props }, ref) => (
  <SwitchPrimitive.Root
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center cursor-pointer select-none transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      className,
    )}
    {...props}
  />
))
Switch.displayName = SwitchPrimitive.Root.displayName

const SwitchThumb = React.forwardRef(({ className, ...props }, ref) => (
  <SwitchPrimitive.Thumb
    ref={ref}
    className={cn(
      "pointer-events-none block w-3 h-3 rounded-full bg-background shadow-ring transition-transform data-[state=checked]:translate-x-4",
      className,
    )}
    {...props}
  />
))
SwitchThumb.displayName = SwitchPrimitive.Thumb.displayName

export { Switch, SwitchThumb }
