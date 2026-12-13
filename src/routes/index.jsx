import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bug } from "lucide-react";
import AppHeader from "@/components/layout/AppHeader";
import FeatureGrid from "@/components/landing/FeatureGrid";
import FrameworkGrid from "@/components/landing/FrameworkGrid";
import HowItWorks from "@/components/landing/HowItWorks";
import RisingTileHero from "@/components/landing/RisingTileHero";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />
      <main>
        <RisingTileHero />
        <FeatureGrid />
        <HowItWorks />
        <FrameworkGrid />
        <section className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6 lg:pb-24">
          <div className="grid-lines rounded-md border border-border bg-card/60 px-6 py-10 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14 lg:py-14">
            <div className="max-w-2xl">
              <p className="mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                Ready when you are
              </p>
              <h2 className="display mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-[34px]">
                Bring one failing request. Leave with the fix.
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                No sign-in needed to run a diagnosis. Eight demo scenarios are loaded in the
                debugger if you want to see the engine work first.
              </p>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <Link
                to="/dashboard"
                className="display inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-primary px-6 py-3 text-[14px] font-semibold text-primary-foreground shadow-[0_0_22px_rgba(59,130,246,0.25)] transition-colors hover:bg-[#60a5fa]"
              >
                <Bug className="h-4 w-4" />
                Start debugging
              </Link>
              <Link
                to="/extension"
                className="display inline-flex min-h-14 items-center justify-center gap-4 rounded-md border border-border bg-secondary/60 px-6 py-3 text-[14px] font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-secondary"
              >
                Get the extension
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
