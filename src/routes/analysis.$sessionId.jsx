import { createFileRoute, useParams, Link } from "@tanstack/react-router";
import {
  Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { CodeBlock } from "@/components/ui/code-block";
import { runAnalysis, saveAnalysis, listSessions } from "@/lib/server-fns";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/analysis/$sessionId")({
  component: Analysis,
});

function Analysis() {
  const params = useParams();
  const sessionId = params.sessionId;
  const [diagnosis, setDiagnosis] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("summary");
  const [verificationStatus, setVerificationStatus] = useState("unverified");
  const [verificationNote, setVerificationNote] = useState("");

  useEffect(() => {
    loadDiagnosis();
  }, [sessionId]);

  async function loadDiagnosis() {
    setIsLoading(true);
    try {
      if (sessionId === "new") {
        setIsLoading(false);
        return;
      }
      const result = await listSessions();
      const session = (result || []).find((s) => s.id === sessionId);
      if (session && session.diagnosis) {
        setDiagnosis(session.diagnosis);
        setVerificationStatus(session.verification_status || "unverified");
        setVerificationNote(session.verification_note || "");
      }
    } catch (err) {
      console.error("Failed to load diagnosis:", err);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleRetest() {
    if (!diagnosis) return;
    setIsLoading(true);
    try {
      const evidence = {
        message: diagnosis.request_summary?.api_url || "",
        apiUrl: diagnosis.request_summary?.api_url || "",
        method: diagnosis.request_summary?.method || "GET",
        status: diagnosis.request_summary?.status || null,
        frontendOrigin: diagnosis.request_summary?.frontend_origin || "",
        backendOrigin: diagnosis.request_summary?.backend_origin || "",
        frontendFramework: diagnosis.frameworks?.frontend || "unknown",
        backendFramework: diagnosis.frameworks?.backend || "unknown",
      };
      const result = await runAnalysis({ data: evidence });
      setDiagnosis(result.diagnosis);
    } catch (err) {
      console.error("Retest failed:", err);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSaveVerification() {
    if (!diagnosis || !sessionId) return;
    try {
      await saveAnalysis({
        sessionId,
        data: {
          ...diagnosis,
          verification_status: verificationStatus,
          verification_note: verificationNote,
          updated_at: new Date().toISOString(),
        },
      });
      alert("Verification saved");
    } catch (err) {
      console.error("Save failed:", err);
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
          <p className="text-muted-foreground text-sm">Loading diagnosis...</p>
        </div>
      </div>
    );
  }

  if (!diagnosis) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 text-center">
        <div>
          <h1 className="text-2xl font-bold text-destructive">Diagnosis not found</h1>
          <p className="mt-4 text-muted-foreground">The analysis session could not be loaded.</p>
          <Link to="/dashboard" className="mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground hover:bg-primary/90 rounded-md">
            Back to dashboard
          </Link>
        </div>
      </div>
    );
  }

  const SEVERITY_BADGE = {
    critical: "destructive",
    high: "outline",
    medium: "secondary",
    low: "secondary",
    info: "outline",
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 font-semibold text-lg tracking-tight">
              <span className="text-primary">CORS</span>FIXER
            </Link>
            <span className="ml-2 text-xs text-muted-foreground">Analysis</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={handleRetest} disabled={isLoading}>
              {isLoading ? "Retesting..." : "Retest"}
            </Button>
            <Button onClick={handleSaveVerification}>Save verification</Button>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 p-6">
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Analysis Results</h1>
                <p className="text-muted-foreground text-sm">
                  Session {sessionId} &bull; {new Date(diagnosis.generated_at || Date.now()).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={SEVERITY_BADGE[diagnosis.severity] || "secondary"}>
                  {diagnosis.severity}
                </Badge>
                <Badge variant="outline">{diagnosis.category}</Badge>
              </div>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="evidence">Evidence</TabsTrigger>
              <TabsTrigger value="fix">Fix Panel</TabsTrigger>
              <TabsTrigger value="verification">Verification</TabsTrigger>
            </TabsList>

            <TabsContent value="summary" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Category</CardTitle>
                    <CardDescription className="text-xs text-muted-foreground">{diagnosis.category_label}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-semibold">{diagnosis.title}</p>
                    <p className="text-sm text-muted-foreground mt-1">{diagnosis.root_cause}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Severity</CardTitle>
                    <CardDescription className="text-xs text-muted-foreground">Impact level</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-semibold">{diagnosis.severity}</p>
                    <p className="text-sm text-muted-foreground mt-1">Confidence: {Math.round((diagnosis.confidence || 0) * 100)}%</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Stage</CardTitle>
                    <CardDescription className="text-xs text-muted-foreground">Failure layer</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-semibold">{diagnosis.stage}</p>
                    <p className="text-sm text-muted-foreground mt-1">{diagnosis.stage_note}</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Explanation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{diagnosis.explanation}</p>
                  <p className="mt-3 text-sm font-medium text-foreground">Plain language:</p>
                  <p className="mt-1 text-sm text-muted-foreground">{diagnosis.plain}</p>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Responsible Layer</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{diagnosis.responsible_layer}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      File to inspect: <span className="font-mono text-xs">{diagnosis.file_to_inspect}</span>
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Request Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Method</span>
                        <span className="font-mono">{diagnosis.request_summary?.method}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Status</span>
                        <span className="font-mono">{diagnosis.request_summary?.status ?? "n/a"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Frontend</span>
                        <span className="font-mono text-xs truncate">{diagnosis.request_summary?.frontend_origin}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Backend</span>
                        <span className="font-mono text-xs truncate">{diagnosis.request_summary?.backend_origin}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {diagnosis.alternative_causes && diagnosis.alternative_causes.length && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Alternative Causes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                      {diagnosis.alternative_causes.map((cause, i) => (
                        <li key={i}>{cause}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {diagnosis.follow_up_questions && diagnosis.follow_up_questions.length && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Follow-up Questions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                      {diagnosis.follow_up_questions.map((q, i) => (
                        <li key={i}>{q}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="evidence" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Evidence</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-muted p-3 rounded-lg">
                        <p className="text-xs font-semibold mb-1">API URL</p>
                        <p className="text-sm font-mono text-muted-foreground break-all">{diagnosis.request_summary?.api_url}</p>
                      </div>
                      <div className="bg-muted p-3 rounded-lg">
                        <p className="text-xs font-semibold mb-1">Frontend Origin</p>
                        <p className="text-sm font-mono text-muted-foreground break-all">{diagnosis.request_summary?.frontend_origin}</p>
                      </div>
                      <div className="bg-muted p-3 rounded-lg">
                        <p className="text-xs font-semibold mb-1">Backend Origin</p>
                        <p className="text-sm font-mono text-muted-foreground break-all">{diagnosis.request_summary?.backend_origin}</p>
                      </div>
                      <div className="bg-muted p-3 rounded-lg">
                        <p className="text-xs font-semibold mb-1">Status</p>
                        <p className="text-sm font-mono text-muted-foreground">{diagnosis.request_summary?.status ?? "n/a"}</p>
                      </div>
                    </div>
                    <div className="bg-muted p-3 rounded-lg">
                      <p className="text-xs font-semibold mb-1">Console Error</p>
                      <p className="text-sm font-mono text-muted-foreground break-all whitespace-pre-wrap">
                        {diagnosis.evidence?.[0]?.value || "Not captured"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="fix" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Fix for {diagnosis.frameworks?.backend || "generic"}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      {diagnosis.config_changes && diagnosis.config_changes.length ? (
                        <>
                          Configuration changes:<br />
                          {diagnosis.config_changes.map((c, i) => (
                            <div key={i} className="text-xs ml-2 text-muted-foreground">• {c}</div>
                          ))}
                        </>
                      ) : (
                        "No specific configuration changes recommended."
                      )}
                    </p>

                    {diagnosis.corrected_code && (
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground">Corrected code ({diagnosis.code_language}):</p>
                        <CodeBlock className="w-full">
                          {diagnosis.corrected_code}
                        </CodeBlock>
                        <Button variant="outline" size="sm" onClick={() => {
                          navigator.clipboard.writeText(diagnosis.corrected_code);
                          alert("Code copied to clipboard");
                        }}>
                          Copy code
                        </Button>
                      </div>
                    )}

                    {diagnosis.changes && diagnosis.changes.length && (
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground">Changes:</p>
                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                          {diagnosis.changes.map((c, i) => (
                            <li key={i}>
                              <span className="font-medium">{c.change}</span> — {c.why}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <p className="text-xs font-semibold text-muted-foreground mt-4">Verification steps:</p>
                    <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-1">
                      {diagnosis.verification_steps?.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="verification" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Fix Verification</CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    Record whether you applied the fix and the result.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Verification status</Label>
                      <div className="flex gap-2">
                        {["unverified", "applied", "resolved", "still_failing"].map((status) => (
                          <button
                            key={status}
                            onClick={() => setVerificationStatus(status)}
                            className={cn(
                              "flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors border",
                              verificationStatus === status
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-background text-muted-foreground border-border hover:bg-muted",
                            )}
                          >
                            {status.replace("_", " ").toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Notes (optional)</Label>
                      <Textarea
                        placeholder="What did you change? Did it work? Any issues?"
                        rows={3}
                        value={verificationNote}
                        onChange={(e) => setVerificationNote(e.target.value)}
                      />
                    </div>

                    <Button
                      onClick={handleSaveVerification}
                      className="w-full"
                    >
                      Save verification
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

export default function AnalysisCatchBoundary() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      <div>
        <h1 className="text-2xl font-bold text-destructive">Error loading analysis</h1>
        <Link to="/dashboard" className="mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground hover:bg-primary/90 rounded-md">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
