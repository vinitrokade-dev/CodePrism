const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("cp_token");

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // FIXED: Error() only takes one message argument — the old code passed
    // a second argument that was silently dropped, so failed requests with
    // no data.message/data.error showed a blank error instead of the status.
    throw new Error(data.message || data.error || `Request failed (${res.status})`);
  }
  return data;
}

export default apiFetch;