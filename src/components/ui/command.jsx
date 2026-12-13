import * as React from "react"
import { cn } from "@/lib/utils"
import * as CommandPrimitive from "@radix-ui/react-command-dialog"

const Command = CommandPrimitive.Root

const CommandList = CommandPrimitive.List

const CommandEmpty = CommandPrimitive.Empty

const CommandGroup = CommandPrimitive.Group

const CommandItem = CommandPrimitive.Item

const CommandSeparator = CommandPrimitive.Separator

const CommandShortcut = ({ className, ...props }) => (
  <CommandPrimitive.Shortcut
    className={cn("ml-auto text-xs tracking-widest text-muted-foreground", className)}
    {...props}
  />
)
CommandShortcut.displayName = "CommandShortcut"

export {
  Command,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
}
