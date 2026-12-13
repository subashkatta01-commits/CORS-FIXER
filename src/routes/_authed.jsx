import { createFileRoute, Outlet, Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/AuthContext";

export const Route = createFileRoute("/_authed")({
  component: AuthedLayout,
});

function AuthedLayout() {
  const { user, isLoadingAuth, navigateToLogin } = useAuth();

  if (isLoadingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
      </div>
    );
  }

  if (!user) {
    navigateToLogin();
    return null;
  }

  return (
    <div className="flex h-screen bg-background">
      <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-card p-4">
          <div className="flex items-center gap-2 mb-8">
            <span className="text-primary font-bold text-lg">CORS</span>
            <span className="font-semibold text-sm tracking-tight">FIXER</span>
          </div>
          <nav className="flex flex-col gap-1">
            <Link
              to="/dashboard"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground"
            >
              Dashboard
            </Link>
            <Link
              to="/_authed/history"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              History
            </Link>
            <Link
              to="/assistant"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              AI Assistant
            </Link>
            <Link
              to="/extension"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              Extension
            </Link>
          </nav>
          <div className="mt-auto pt-4 border-t border-border">
            <div className="px-3 py-2 text-xs text-muted-foreground">
              {user?.email || "Signed in"}
            </div>
            <button
              onClick={() => {
                window.location.href = "/login";
              }}
              className="w-full px-3 py-2 text-sm text-muted-foreground hover:text-destructive transition-colors"
            >
              Sign out
            </button>
          </div>
        </aside>
        <div className="flex-1 overflow-auto p-8">
          <Outlet />
        </div>
      </div>
  );
}

export default function AuthedCatchBoundary() {
  return <div>Error loading authed layout</div>;
}
