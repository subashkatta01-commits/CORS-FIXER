import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Card, CardContent, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollAreaBar, ScrollAreaCorner, ScrollAreaTrack } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/assistant")({
  component: Assistant,
});

function MessageBubble({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={cn("flex gap-3 max-w-[80%]", isUser ? "flex-row-reverse md:ml-auto" : "flex-col")}>
      <div
        className={cn(
          "rounded-lg p-3 text-sm",
          isUser ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
        )}
      >
        {msg.content}
      </div>
    </div>
  );
}

function Assistant() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I'm your CORS debugging assistant. Ask me about a specific diagnosis, framework fix, or verification step.",
    },
  ]);
  const [input, setInput] = useState("");
  const [diagnosisContext, setDiagnosisContext] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem("corsfixer:diagnosisContext");
    if (saved) {
      setDiagnosisContext(saved);
    }
  }, []);

  async function sendMessage() {
    if (!input.trim()) return;
    const userMessage = input;
    setInput("");
    setIsLoading(true);

    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);

    try {
      const context = diagnosisContext ? `\n\nDiagnosis context:\n${diagnosisContext}` : "";
      const response = generateAssistantResponse(userMessage, context);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
    } catch (err) {
      console.error("Assistant error:", err);
      setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  }

  function generateAssistantResponse(message, context) {
    const lower = message.toLowerCase();

    if (lower.includes("cors") && lower.includes("header")) {
      return "To fix a missing CORS header, your backend needs to send `Access-Control-Allow-Origin` matching your frontend's exact origin. If you're sending cookies or auth headers, also set `Access-Control-Allow-Credentials: true` and never use `*` as the origin. Which backend framework are you using?";
    }
    if (lower.includes("preflight") || lower.includes("options")) {
      return "OPTIONS preflight requests must return 204 or 200 with CORS headers (`Access-Control-Allow-Methods`, `Access-Control-Allow-Headers`). Browsers don't follow redirects on preflight, so serve it directly. What status code are you seeing?";
    }
    if (lower.includes("credentials") && lower.includes("wildcard")) {
      return "You can't combine `Access-Control-Allow-Origin: *` with `Access-Control-Allow-Credentials: true`. Echo the exact `Origin` header value instead. This is a browser security requirement, not something you can bypass.";
    }
    if (lower.includes("express")) {
      return "For Express, install `cors` and configure it: `app.use(cors({ origin: 'https://your-frontend.com', credentials: true }))`. Handle OPTIONS with `app.options('*', cors())`. Need the full code snippet?";
    }
    if (lower.includes("403") || lower.includes("forbidden")) {
      return "A 403 means you're authenticated but lack permission. Check your backend authorization rules, not CORS. CORS errors typically show as network failures, not 403 status codes.";
    }
    if (lower.includes("401") || lower.includes("unauthorized")) {
      return "A 401 means you're not authenticated. Check if your request includes a valid `Authorization` header, or if your token has expired. This is separate from CORS.";
    }
    if (context) {
      return `Based on your diagnosis context, I can help with: ${context.slice(0, 200)}... What specifically would you like to know?`;
    }

    return "I can help with CORS errors, framework-specific fixes (Express, Django, Flask, FastAPI, Spring, Laravel, ASP.NET Core), preflight issues, credential conflicts, and verification steps. What would you like to know?";
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      <div className="border-b border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
            AI
          </div>
          <div>
            <h1 className="text-lg font-semibold">AI Assistant</h1>
            <p className="text-xs text-muted-foreground">Ask about CORS fixes, framework configs, or verification</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <ScrollArea className="h-full">
            {messages.map((msg) => (
              <MessageBubble key={msg.content + msg.role} msg={msg} />
            ))}
            {isLoading && (
              <div className="flex gap-3 flex-col">
                <div className="rounded-lg p-3 text-sm bg-muted text-muted-foreground animate-pulse">
                  Typing...
                </div>
              </div>
            )}
            <ScrollAreaTrack className="h-full">
              <ScrollAreaBar />
            </ScrollAreaTrack>
            <ScrollAreaCorner />
          </ScrollArea>
        </div>

        <div className="border-t border-border p-4 bg-background/50">
          <div className="flex items-center gap-2">
            <Input
              placeholder="Ask about CORS fixes, framework configs..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              className="flex-1"
            />
            <Button onClick={sendMessage} disabled={isLoading} className="h-9">
              {isLoading ? "..." : "Send"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AssistantCatchBoundary() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      <div>
        <h1 className="text-2xl font-bold text-destructive">Error loading assistant</h1>
        <Link to="/" className="mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground hover:bg-primary/90 rounded-md">
          Back home
        </Link>
      </div>
    </div>
  );
}
