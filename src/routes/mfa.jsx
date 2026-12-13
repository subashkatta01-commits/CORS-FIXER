import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";

export const Route = createFileRoute("/mfa")({
  component: Mfa,
});

function Mfa() {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [digit1, setDigit1] = useState("");
  const [digit2, setDigit2] = useState("");
  const [digit3, setDigit3] = useState("");
  const [digit4, setDigit4] = useState("");
  const [digit5, setDigit5] = useState("");
  const [digit6, setDigit6] = useState("");

  const fullCode = `${digit1}${digit2}${digit3}${digit4}${digit5}${digit6}`;

  function handleDigitChange(index, value) {
    const digits = [digit1, digit2, digit3, digit4, digit5, digit6];
    digits[index] = value;
    setDigit1(digits[0]);
    setDigit2(digits[1]);
    setDigit3(digits[2]);
    setDigit4(digits[3]);
    setDigit5(digits[4]);
    setDigit6(digits[5]);
    setCode(digits.join(""));

    if (value && index < 5) {
      const nextInput = document.getElementById(`mfa-digit-${index + 1}`);
      nextInput?.focus();
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Two-factor authentication</CardTitle>
          <CardDescription>Enter the 6-digit code from your authenticator app</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label>Enter your 6-digit code</Label>
              <div className="flex gap-2 justify-center">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <input
                    key={i}
                    id={`mfa-digit-${i}`}
                    type="text"
                    maxLength={1}
                    value={i === 1 ? digit1 : i === 2 ? digit2 : i === 3 ? digit3 : i === 4 ? digit4 : i === 5 ? digit5 : digit6}
                    onChange={(e) => handleDigitChange(i - 1, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !e.target.value && i > 1) {
                        document.getElementById(`mfa-digit-${i - 1}`)?.focus();
                      }
                    }}
                    className="w-10 h-10 rounded-lg border border-input text-center font-mono text-lg focus:ring-2 focus:ring-primary outline-none"
                    autoFocus={i === 1}
                  />
                ))}
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading || fullCode.length !== 6}>
              {isLoading ? "Verifying..." : "Verify code"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <p className="text-center text-sm text-muted-foreground">
            Didn't receive a code?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Sign in instead
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default function MFACatchBoundary() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      <div>
        <h1 className="text-2xl font-bold text-destructive">Error loading page</h1>
        <Link to="/" className="mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground hover:bg-primary/90 rounded-md">
          Back home
        </Link>
      </div>
    </div>
  );
}
