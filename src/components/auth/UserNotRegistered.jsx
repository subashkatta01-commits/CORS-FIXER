import { Link } from "@tanstack/react-router"
import { AuthLayout } from "@/components/auth/AuthLayout"
import { Button } from "@/components/ui/button"

export function UserNotRegistered() {
  return (
    <AuthLayout title="Account Not Found" subtitle="Create an account to get started">
      <div className="space-y-4">
        <p className="text-muted-foreground">
          We couldn't find an account with that email address.
        </p>
        <Button asChild className="w-full">
          <Link to="/register">Create account</Link>
        </Button>
      </div>
    </AuthLayout>
  )
}

export default UserNotRegistered
