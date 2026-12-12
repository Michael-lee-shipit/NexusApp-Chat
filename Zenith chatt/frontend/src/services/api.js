const configuredApiUrl =
  window.NEXUS_API_URL ||
  window.ZENITH_API_URL ||
  import.meta.env?.VITE_API_BASE_URL;

const localHosts = ["localhost", "127.0.0.1", "[::1]"];
const apiPort = window.ZENITH_API_PORT || "8000";
const { hostname, origin, port, protocol } = window.location;
const developmentProxy = import.meta.env?.DEV;

export const API_URL = (configuredApiUrl ||
  (protocol === "file:"
    ? `http://127.0.0.1:${apiPort}`
    : developmentProxy
      ? origin
      : localHosts.includes(hostname) && port !== apiPort
        ? `${protocol}//${hostname}:${apiPort}`
        : origin
  )).replace(/\/$/, "");

export const AUTH_CONNECTION_ERROR =
  "We couldn't connect to the server. Please try again in a moment.";

export async function readApiResponse(response) {
  const responseText = await response.text();
  if (!responseText) return {};

  try {
    return JSON.parse(responseText);
  } catch {
    return { detail: responseText };
  }
}

export function apiErrorMessage(data, fallback) {
  if (typeof data.detail === "string") return data.detail;
  if (Array.isArray(data.detail)) {
    return data.detail.map((issue) => issue.msg || String(issue)).join(" ");
  }
  return fallback;
}

export function wakeApi() {
  fetch(`${API_URL}/health`, { method: "GET", cache: "no-store" }).catch(
    () => {},
  );
}
