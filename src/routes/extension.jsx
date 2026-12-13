import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownToLine, FileCode2, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";
import AppHeader from "@/components/layout/AppHeader";
import backgroundFile from "../../extension/background.js?raw";
import manifestFile from "../../extension/manifest.json?raw";
import popupHtmlFile from "../../extension/popup.html?raw";
import popupJsFile from "../../extension/popup.js?raw";
import readmeFile from "../../extension/README.md?raw";

export const Route = createFileRoute("/extension")({
  component: Extension,
});

const FILES = [
  { name: "manifest.json", content: manifestFile, mime: "application/json", required: true },
  { name: "background.js", content: backgroundFile, mime: "text/javascript", required: true },
  { name: "popup.html", content: popupHtmlFile, mime: "text/html", required: true },
  { name: "popup.js", content: popupJsFile, mime: "text/javascript", required: true },
  { name: "README.md", content: readmeFile, mime: "text/markdown", required: false },
];

const STEPS = [
  "Download the four required files into the same folder. README.md is optional.",
  "Open chrome://extensions (or edge://extensions) and turn on Developer mode.",
  "Click Load unpacked and select the folder containing manifest.json.",
  "Open the extension popup, paste the app URL shown above, and save it.",
];

function Extension() {
  const [appUrl, setAppUrl] = useState("");

  useEffect(() => {
    setAppUrl(window.location.origin);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />
      <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:py-12">
        <div className="max-w-3xl">
          <p className="mono text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
            Browser detection
          </p>
          <h1 className="display mt-2 text-2xl font-semibold tracking-tight sm:text-[30px]">
            The CORSFIXER extension
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
            Manifest V3, no build step. Download the files below and load the folder as an unpacked
            extension in Chrome or Edge.
          </p>
          <div className="mono mt-4 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-md border border-border bg-card/60 px-3 py-2 text-[11px] text-muted-foreground">
            <span>app URL for the popup:</span>
            <code className="break-all font-semibold text-foreground">{appUrl || "Loading app URL..."}</code>
          </div>
        </div>

        <section className="mt-6 rounded-md border border-border bg-card/60 p-4 sm:p-5" aria-label="Extension installation steps">
          <ol className="space-y-3">
            {STEPS.map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-[13px] leading-relaxed text-foreground/85">
                <span className="mono mt-0.5 text-[10px] font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-4 rounded-md border border-border bg-card/60 p-4 sm:p-5" aria-labelledby="extension-files-title">
          <div className="mb-3 flex items-center gap-2">
            <FileCode2 className="h-4 w-4 text-muted-foreground" />
            <h2 id="extension-files-title" className="mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Files
            </h2>
          </div>
          <ul className="space-y-1">
            {FILES.map((file) => (
              <li key={file.name}>
                <a
                  href={`data:${file.mime};charset=utf-8,${encodeURIComponent(file.content)}`}
                  download={file.name}
                  data-testid={`download-${file.name}`}
                  className="group flex min-h-10 items-center justify-between gap-3 rounded px-2.5 text-[12px] transition-colors hover:bg-secondary/70"
                >
                  <span className="mono flex min-w-0 items-center gap-2">
                    <span className="truncate text-foreground/90">{file.name}</span>
                    <span className="text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
                      {file.required ? "required" : "optional"}
                    </span>
                  </span>
                  <ArrowDownToLine className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-4 rounded-md border border-amber-500/30 bg-amber-500/5 p-4 sm:p-5">
          <h2 className="mono flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-400">
            <ShieldAlert className="h-4 w-4" />
            Honest limits
          </h2>
          <p className="mt-2 max-w-4xl text-[12px] leading-relaxed text-muted-foreground">
            The bundled extension currently saves your app URL and can open CORSFIXER. Automatic
            request capture and sending evidence to the dashboard are not wired up yet. Chrome may
            also hide response details for blocked requests.
          </p>
        </section>
      </main>
    </div>
  );
}
