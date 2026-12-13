import { AuthLayout } from "@/components/auth/AuthLayout"

export function ConsentPage() {
  return (
    <AuthLayout title="Consent" subtitle="Review and accept our terms">
      <div className="space-y-4">
        <div className="prose prose-sm max-w-none">
          <p>
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
        <div className="flex items-start gap-3">
          <input type="checkbox" id="consent" className="mt-0.5" />
          <label htmlFor="consent" className="text-sm">
            I agree to the terms and conditions
          </label>
        </div>
        <button
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-4 py-2"
        >
          Continue
        </button>
      </div>
    </AuthLayout>
  )
}

export default ConsentPage
