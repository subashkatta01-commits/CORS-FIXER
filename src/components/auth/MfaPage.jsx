import { AuthLayout } from "@/components/auth/AuthLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function MfaPage() {
  return (
    <AuthLayout title="Two-Factor Authentication" subtitle="Verify your identity">
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Enter your 6-digit code</label>
          <Input maxLength={6} placeholder="000000" />
        </div>
        <Button type="button" className="w-full">
          Verify Code
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Didn't receive a code?{" "}
          <span className="text-primary hover:underline">Resend code</span>
        </p>
      </div>
    </AuthLayout>
  )
}

export default MfaPage
