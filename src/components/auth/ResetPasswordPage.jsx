import { Link } from "@tanstack/react-router"
import { AuthLayout } from "@/components/auth/AuthLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function ResetPasswordPage() {
  return (
    <AuthLayout title="Reset Password" subtitle="Set a new password">
      <form className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">New password</label>
          <Input type="password" placeholder="••••••••" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Confirm password</label>
          <Input type="password" placeholder="••••••••" />
        </div>
        <Button type="button" className="w-full">
          Reset Password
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

export default ResetPasswordPage
