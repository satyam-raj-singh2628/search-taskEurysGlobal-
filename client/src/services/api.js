const API_BASE = "http://localhost:5000/api";

export async function searchApi(query, signal) {
  try {
    const res = await fetch(
      `${API_BASE}/search?q=${encodeURIComponent(query)}`,
      { signal },
    );

    if (!res.ok) {
      throw new Error("Server Error");
    }

    return await res.json();
  } catch (error) {
    throw error;
  }
}
