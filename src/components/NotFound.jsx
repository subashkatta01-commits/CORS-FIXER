import { Link } from "@tanstack/react-router"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="text-9xl font-bold text-muted-foreground">404</div>
      <h2 className="text-3xl font-bold tracking-tight">Page not found</h2>
      <p className="mt-4 text-lg text-muted-foreground max-w-md">
        The page you are looking for does not exist.
      </p>
      <div className="mt-8 flex items-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-4 py-2"
        >
          Go home
        </Link>
      </div>
    </div>
  )
}
