# CORSFIXER Browser Extension Starter

This Manifest V3 starter stores your CORSFIXER app URL in extension-local storage and opens it from the popup.
Automatic request capture and evidence handoff are not implemented yet.

## Structure

- `manifest.json` - Extension manifest (Manifest V3)
- `background.js` - Background service worker
- `popup.html` - Extension popup UI
- `popup.js` - Popup logic

## Install in Chrome or Edge

1. Keep `manifest.json`, `background.js`, `popup.html`, and `popup.js` together in one folder.
2. Open `chrome://extensions` or `edge://extensions` and enable Developer mode.
3. Click **Load unpacked** and select that folder.
4. Open the extension popup, save your CORSFIXER app URL, then use **Open app**.

## Permissions

- `storage` - Save the app URL locally in the browser.
