export function initServerErrorCapture() {
  if (typeof process === "undefined") return;

  process.on("uncaughtException", (error) => {
    console.error("Uncaught exception:", error);
  });

  process.on("unhandledRejection", (reason) => {
    console.error("Unhandled rejection:", reason);
  });
}

export function captureServerError(error, context = {}) {
  console.error("Server error captured:", {
    message: error.message,
    stack: error.stack,
    context,
    timestamp: new Date().toISOString(),
  });
}
