import * as React from "react"
import { cn } from "@/lib/utils"
import { ScrollArea, ScrollAreaBar, ScrollAreaCorner, ScrollAreaTrack } from "@/components/ui/scroll-area"

export function ChatThread({ messages = [] }) {
  return (
    <ScrollArea className="flex-1 h-full p-4 space-y-4">
      {messages.map((msg, i) => (
        <div
          key={i}
          className={cn(
            "flex max-w-[80%] gap-3",
            msg.role === "assistant" ? "flex-col" : "flex-row-reverse md:ml-auto",
          )}
        >
          <div className="rounded-lg p-3 text-sm">
            {msg.content}
          </div>
        </div>
      ))}
      <ScrollAreaTrack className="h-full">
        <ScrollAreaBar />
      </ScrollAreaTrack>
      <ScrollAreaCorner />
    </ScrollArea>
  )
}
