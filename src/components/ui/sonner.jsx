import * as React from "react"
import { Toaster as Sonner } from "sonner"

export { Sonner }

export function Toast() {
  return <Sonner position="bottom-right" richColors />
}

export default Toast
