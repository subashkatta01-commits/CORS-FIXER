import { Link, useLocation } from "@tanstack/react-router";
import { Bot, History, LogOut, Radar, Terminal } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: Terminal },
  { to: "/browser", label: "Ext Detected", icon: Radar },
  { to: "/history", label: "History", icon: History },
  { to: "/assistant", label: "AI Chat", icon: Bot },
];

export default function AppHeader() {
  const location = useLocation();
  const { user, isLoadingAuth, navigateToLogin, logout } = useAuth();
  const isActive = (to) => location.pathname === to || location.pathname.startsWith(to + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-[#0B0F19]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <span className="display text-[15px] font-bold tracking-[0.16em] text-foreground glow-text">
            CORSFIXER
          </span>
          <span className="mono hidden rounded border border-border bg-secondary/60 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-muted-foreground md:inline">
            stop guessing
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={[
                "flex items-center gap-2 rounded-md px-3 py-2 text-[13px] font-medium transition-colors",
                isActive(to)
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
              ].join(" ")}
            >
              <Icon className="h-4 w-4" strokeWidth={1.75} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <span className="mono hidden items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-muted-foreground lg:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />
            engine online
          </span>
          {!isLoadingAuth && !user ? (
            <button
              type="button"
              onClick={() => navigateToLogin()}
              className="mono hidden text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              sign in
            </button>
          ) : null}
          {!isLoadingAuth && user ? (
            <button
              type="button"
              onClick={() => logout()}
              className="mono hidden max-w-[140px] items-center gap-1.5 truncate text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground sm:flex"
              title={`${user.full_name || user.email} — sign out`}
            >
              <span className="truncate">{String(user.full_name || user.email || "").split(" ")[0] || "account"}</span>
              <LogOut className="h-3 w-3 shrink-0" />
            </button>
          ) : null}
          <Link
            to="/dashboard"
            className="display rounded-md bg-primary px-3.5 py-2 text-[12px] font-semibold text-primary-foreground shadow-[0_0_18px_rgba(59,130,246,0.3)] transition-colors hover:bg-[#60a5fa]"
          >
            Analyze
          </Link>
        </div>
      </div>

      <div className="no-scrollbar flex gap-1 overflow-x-auto border-t border-border/70 px-3 py-2 md:hidden">
        {NAV.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className={[
              "flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11.5px] font-medium",
              isActive(to) ? "bg-secondary text-foreground" : "text-muted-foreground",
            ].join(" ")}
          >
            <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
            {label}
          </Link>
        ))}
      </div>
    </header>
  );
}