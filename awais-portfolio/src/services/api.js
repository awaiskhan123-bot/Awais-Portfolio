const DEFAULT_BASE = 'http://127.0.0.1:8000';
const DEFAULT_TIMEOUT_MS = 15000;

export function getApiBaseUrl() {
  const configured = import.meta.env.VITE_API_BASE_URL;
  return configured ? configured.replace(/\/$/, '') : DEFAULT_BASE;
}

/**
 * Check backend health status
 */
export async function checkBackendHealth({ timeout = 5000 } = {}) {
  const base = getApiBaseUrl();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${base}/`, {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timeoutId);
    return response.ok;
  } catch (error) {
    clearTimeout(timeoutId);
    return false;
  }
}

/**
 * Send chat message to FastAPI backend with timeout & validation
 */
export async function sendChatMessage(message, { timeout = DEFAULT_TIMEOUT_MS } = {}) {
  if (!message || typeof message !== 'string' || !message.trim()) {
    throw new Error('Message cannot be empty.');
  }

  const base = getApiBaseUrl();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${base}/chat`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ message: message.trim() }),
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      let errorDetail = '';
      try {
        const errorJson = await response.json();
        errorDetail = errorJson.detail || errorJson.message || '';
      } catch {
        errorDetail = await response.text().catch(() => '');
      }
      throw new Error(errorDetail || `Backend returned status ${response.status}`);
    }

    const data = await response.json();

    if (!data || typeof data !== 'object') {
      throw new Error('Invalid JSON payload received from backend.');
    }

    const reply = data.reply ?? data.response ?? data.message;
    if (!reply) {
      throw new Error('No reply field returned by backend.');
    }

    return String(reply).trim();
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('Backend request timed out (15s). Please check server connectivity.');
    }
    throw error;
  }
}
