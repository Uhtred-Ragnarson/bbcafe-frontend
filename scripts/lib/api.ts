// src/lib/api.ts
const API_BASE = process.env.NEXT_PUBLIC_API_BASE!;

export async function getMenu() {
  const res = await fetch(`${API_BASE}/menu`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch menu");
  return res.json();
}
