import { AuthLayout } from "@/components/auth/AuthLayout"
import { Button } from "@/components/ui/button"

export function MfaManage() {
  return (
    <AuthLayout title="Two-Factor Authentication" subtitle="Manage your security settings">
      <div className="space-y-6">
        <div className="space-y-4">
          <Button variant="outline" className="w-full">
            Disable Two-Factor Authentication
          </Button>
        </div>
        <div className="bg-card border p-4 rounded-lg">
          <p className="text-sm text-muted-foreground">
            Recovery codes allow you to access your account if you lose your device.
          </p>
          <Button variant="outline" className="w-full">
            Show Recovery Codes
          </Button>
        </div>
      </div>
    </AuthLayout>
  )
}

export default MfaManage
