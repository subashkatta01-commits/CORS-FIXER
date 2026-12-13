import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Card, CardContent, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { listSessions } from "@/lib/server-fns";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/history")({
  component: History,
});

function History() {
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadSessions();
  }, []);

  async function loadSessions() {
    setIsLoading(true);
    try {
      const result = await listSessions();
      setSessions((result || []).reverse());
    } catch (err) {
      console.error("Failed to load sessions:", err);
    } finally {
      setIsLoading(false);
    }
  }

  const SEVERITY_BADGE = {
    critical: "destructive",
    high: "outline",
    medium: "secondary",
    low: "secondary",
    info: "outline",
  };

  const VERIFICATION_BADGE = {
    unverified: "bg-secondary text-secondary-foreground",
    applied: "bg-blue-500/10 text-blue-500 border-blue-500/30",
    resolved: "bg-green-500/10 text-green-500 border-green-500/30",
    still_failing: "bg-red-500/10 text-red-500 border-red-500/30",
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 font-semibold text-lg tracking-tight">
              <span className="text-primary">CORS</span>FIXER
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              New Analysis
            </Link>
          </div>
        </div>
      </nav>

      <div className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">History</h1>
            <p className="text-muted-foreground text-sm">
              Your saved CORS analysis sessions
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={loadSessions}>
              Refresh
            </Button>
          </div>
        </div>

        {sessions.length === 0 ? (
          <Card className="p-8 text-center">
            <CardContent>
              <p className="text-muted-foreground">No analyses yet.</p>
              <p className="text-xs mt-2 text-muted-foreground">
                Run your first diagnosis from the dashboard to see results here.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-1/3">Session</TableHead>
                  <TableHead className="w-1/6">Category</TableHead>
                  <TableHead className="w-1/6">Severity</TableHead>
                  <TableHead className="w-1/6">Status</TableHead>
                  <TableHead className="w-1/6">Date</TableHead>
                  <TableHead className="w-auto">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessions.map((session) => {
                  const d = session.diagnosis || {};
                  return (
                    <TableRow key={session.id} onClick={() => navigate({ to: `/analysis/${session.id}` })}>
                      <TableCell className="font-medium">
                        {session.id.slice(-8)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">{d.category || "unknown"}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={SEVERITY_BADGE[d.severity] || "secondary"} className="text-xs">
                          {d.severity || "unknown"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={cn("text-xs border", VERIFICATION_BADGE[d.verification_status || "unverified"])}>
                          {(d.verification_status || "unverified").replace("_", " ").toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {new Date(session.created_at || session.updated_at || Date.now()).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); navigate({ to: `/analysis/${session.id}` }); }}>
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function HistoryCatchBoundary() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      <div>
        <h1 className="text-2xl font-bold text-destructive">Error loading history</h1>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground hover:bg-primary/90 rounded-md"
        >
          Refresh page
        </button>
      </div>
    </div>
  );
}
