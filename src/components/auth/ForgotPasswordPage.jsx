import { Link } from "@tanstack/react-router"
import { AuthLayout } from "@/components/auth/AuthLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function ForgotPasswordPage() {
  return (
    <AuthLayout title="Forgot Password" subtitle="Reset your password">
      <form className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Email address</label>
          <Input type="email" placeholder="you@example.com" />
        </div>
        <Button type="button" className="w-full">
          Send Reset Link
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Remember your password?{" "}
          <Link to="/login" className="font-semibold underline-offset-4 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}

export default ForgotPasswordPage
