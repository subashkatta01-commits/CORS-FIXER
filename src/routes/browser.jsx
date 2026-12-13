import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Card, CardContent, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/browser")({
  component: Browser,
});

function Browser() {
  const [origin, setOrigin] = useState("");
  const [url, setUrl] = useState("");
  const [results, setResults] = useState(null);
  const [isTesting, setIsTesting] = useState(false);

  async function handleTest() {
    if (!url) return;
    setIsTesting(true);
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: origin ? { Origin: origin } : {},
      });
      const headers = {};
      response.headers.forEach((value, key) => {
        headers[key] = value;
      });
      setResults({
        status: `${response.status} ${response.statusText}`,
        headers,
        body: await response.text(),
      });
    } catch (err) {
      setResults({
        status: "Error",
        headers: {},
        body: err instanceof Error ? err.message : String(err),
      });
    } finally {
      setIsTesting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2 font-semibold text-lg tracking-tight">
            <span className="text-primary">CORS</span>FIXER
          </Link>
        </div>
      </nav>

      <div className="p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Browser CORS Test</h1>
            <p className="text-muted-foreground text-sm">
              Test CORS requests directly from your browser to see what headers the server returns.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Test Request</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Origin header</Label>
                  <Input
                    placeholder="https://your-frontend.com"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>API URL</Label>
                  <Input
                    placeholder="https://api.example.com/data"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                </div>
              </div>
              <Button onClick={handleTest} className="w-full" disabled={isTesting || !url}>
                {isTesting ? "Testing..." : "Test Request"}
              </Button>
            </CardContent>
          </Card>

          {results && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Response</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs">{results.status}</span>
                    <span
                      className={cn(
                        "text-xs font-medium px-2 py-1 rounded",
                        results.status.startsWith("2") || results.status.startsWith("3")
                          ? "bg-green-500/10 text-green-500 border border-green-500/30"
                          : "bg-red-500/10 text-red-500 border border-red-500/30",
                      )}
                    >
                      {results.status.startsWith("2") ? "OK" : "Error"}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-muted-foreground">Headers</p>
                    <div className="bg-muted p-3 rounded-lg text-xs font-mono overflow-x-auto">
                      {Object.entries(results.headers).map(([key, value]) => (
                        <div key={key} className="flex justify-between mb-1">
                          <span className="text-primary">{key}</span>
                          <span className="text-muted-foreground">{value}</span>
                        </div>
                      ))}
                      {Object.keys(results.headers).length === 0 && (
                        <span className="text-muted-foreground">No headers</span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-muted-foreground">Body (preview)</p>
                    <div className="bg-muted p-3 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap">
                      {results.body.slice(0, 500)}{results.body.length > 500 ? "..." : ""}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BrowserCatchBoundary() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      <div>
        <h1 className="text-2xl font-bold text-destructive">Error loading page</h1>
        <Link to="/" className="mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground hover:bg-primary/90 rounded-md">
          Back home
        </Link>
      </div>
    </div>
  );
}
