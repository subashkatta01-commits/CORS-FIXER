import * as React from "react"
import { cn } from "@/lib/utils"
import { Slot } from "@radix-ui/react-slot"

import * as AccordionPrimitive from "@radix-ui/react-accordion"

const Accordion = AccordionPrimitive.Root

const AccordionItem = AccordionPrimitive.Item

const AccordionTrigger = AccordionPrimitive.Header

const AccordionContent = AccordionPrimitive.Content

export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
}
