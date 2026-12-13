import * as React from "react"
import * as OTPInputPrimitive from "@radix-ui/react-pin-input"
import { cn } from "@/lib/utils"

const OTPInput = React.forwardRef(({ className, ...props }, ref) => (
  <OTPInputPrimitive.Root
    ref={ref}
    className={cn("flex items-center gap-2", className)}
    {...props}
  />
))
OTPInput.displayName = OTPInputPrimitive.Root.displayName

const OTPInputGroup = OTPInputPrimitive.Group

const OTPInputField = React.forwardRef(({ className, ...props }, ref) => (
  <OTPInputPrimitive.Input
    ref={ref}
    className={cn(
      "flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background px-1 py-2 text-sm font-mono transition-colors focus:outline-none focus:ring-1 focus:ring-ring disabled:pointer-events-none disabled:opacity-50",
      className,
    )}
    {...props}
  />
))
OTPInputField.displayName = OTPInputPrimitive.Input.displayName

export { OTPInput, OTPInputGroup, OTPInputField }
