import { courses, categories } from "@/types/courses";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://courses-mock-api.onrender.com";

async function fetchWithTimeout(url: string, init?: RequestInit, ms = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);

  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export const getCourses = async (): Promise<courses[]> => {
  try {
    const res = await fetchWithTimeout(`${API_URL}/courses`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
};

export const getCategories = async (): Promise<categories | []> => {
  try {
    const res = await fetchWithTimeout(
      `${API_URL}/categories`,
      { cache: "no-store" },
      8000,
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
};
