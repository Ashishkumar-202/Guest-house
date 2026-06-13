const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, "");

export const API_BASE_URL =
  configuredApiUrl || (import.meta.env.DEV ? "http://localhost:5001" : "");

export const apiUrl = (path) => `${API_BASE_URL}${path}`;
