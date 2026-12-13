export const EXTENSION_SOURCE_CODE = `
// CORS Fixer Extension Source
// This is injected into pages to fix CORS issues

(function() {
  'use strict';

  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
  };

  // Listen for messages from the extension popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'fixCORS') {
      // Modify fetch to add CORS headers
      const originalFetch = window.fetch;
      window.fetch = async (...args) => {
        const response = await originalFetch(...args);
        const headers = new Headers(response.headers);
        Object.entries(corsHeaders).forEach(([key, value]) => {
          headers.set(key, value);
        });
        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers,
        });
      };
      sendResponse({ success: true });
    }
  });
})();
`;

export function getExtensionSource() {
  return EXTENSION_SOURCE_CODE;
}
