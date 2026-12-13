import * as React from "react"
import { cn } from "@/lib/utils"
import * as CalendarPrimitive from "@radix-ui/react-calendar"

const Calendar = React.forwardRef(({ className, ...props }, ref) => (
  <CalendarPrimitive.Root
    ref={ref}
    className={cn("w-full p-1", className)}
    {...props}
  />
))
Calendar.displayName = CalendarPrimitive.Root.displayName

const CalendarHeader = CalendarPrimitive.Header
const CalendarGrid = CalendarPrimitive.Grid
const CalendarBody = CalendarPrimitive.Body
const CalendarRow = CalendarPrimitive.Row
const CalendarHead = CalendarPrimitive.Head
const CalendarCell = CalendarPrimitive.Cell

export {
  Calendar,
  CalendarHeader,
  CalendarGrid,
  CalendarBody,
  CalendarRow,
  CalendarHead,
  CalendarCell,
}
