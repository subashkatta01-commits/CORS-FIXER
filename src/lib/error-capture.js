export function initErrorCapture() {
  if (typeof window === "undefined") return;

  const originalError = console.error;
  console.error = (...args) => {
    originalError.apply(console, args);
    // Could send to error tracking service
  };

  window.addEventListener("unhandledrejection", (event) => {
    console.warn("Unhandled promise rejection:", event.reason);
  });

  window.addEventListener("error", (event) => {
    console.warn("Global error:", event.error);
  });
}

export function captureClientError(error, info) {
  if (typeof window === "undefined") return;
  const payload = {
    message: error?.message ?? String(error),
    stack: error?.stack,
    info,
    url: window.location.href,
    userAgent: navigator.userAgent,
    timestamp: new Date().toISOString(),
  };
  // Send to error tracking endpoint
  fetch("/api/errors", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).catch(() => {
    // Silently fail
  });
}
