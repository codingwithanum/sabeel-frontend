import { API_URL } from "../config/api";

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const text = await res.text();

  console.log("API URL:", `${API_URL}${endpoint}`);
  console.log("API Response:", text);

  if (!res.ok) {
    throw new Error(text || "API Error");
  }

  return JSON.parse(text);
}