export function captureEvent(eventName, properties = {}) {
  if (typeof window === "undefined") return;
  try {
    const payload = {
      name: eventName,
      properties,
      timestamp: new Date().toISOString(),
      url: window.location.href,
    };
    // Send to analytics endpoint if configured
    if (window.__B44_ANALYTICS__) {
      window.__B44_ANALYTICS__.capture(payload);
    }
  } catch (err) {
    // Silently fail - analytics should never break the app
    console.warn("Failed to capture event:", err);
  }
}

export function captureError(error, context = {}) {
  if (typeof window === "undefined") return;
  try {
    const payload = {
      error: error.message,
      stack: error.stack,
      context,
      timestamp: new Date().toISOString(),
      url: window.location.href,
    };
    if (window.__B44_ERRORS__) {
      window.__B44_ERRORS__.capture(payload);
    }
  } catch (err) {
    console.warn("Failed to capture error:", err);
  }
}
