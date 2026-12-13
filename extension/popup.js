document.addEventListener("DOMContentLoaded", () => {
  const appUrlInput = document.getElementById("app-url");
  const saveButton = document.getElementById("save-url");
  const openButton = document.getElementById("open-app");
  const status = document.getElementById("status");
  const storageKey = "corsfixerAppUrl";

  function setStatus(message, isError = false) {
    status.textContent = message;
    status.style.color = isError ? "#f87171" : "#34d399";
  }

  chrome.storage.local.get([storageKey], (result) => {
    if (chrome.runtime.lastError) {
      setStatus(chrome.runtime.lastError.message, true);
      return;
    }

    appUrlInput.value = result[storageKey] || "";
    openButton.disabled = !appUrlInput.value;
  });

  saveButton.addEventListener("click", async () => {
    try {
      const url = new URL(appUrlInput.value.trim());
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        throw new Error("Use an http or https app URL.");
      }

      const appUrl = url.toString().replace(/\/$/, "");
      await chrome.storage.local.set({ [storageKey]: appUrl });
      appUrlInput.value = appUrl;
      openButton.disabled = false;
      setStatus("App URL saved on this device.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not save the app URL.", true);
    }
  });

  openButton.addEventListener("click", () => {
    const appUrl = appUrlInput.value.trim();
    if (!appUrl) return;
    chrome.tabs.create({ url: appUrl }, () => {
      if (chrome.runtime.lastError) {
        setStatus(chrome.runtime.lastError.message, true);
        return;
      }
      setStatus("CORSFIXER opened in a new tab.");
    });
  });
});
