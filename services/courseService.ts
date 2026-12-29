// import { courses, categories } from "@/types/courses";

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL ?? "https://courses-mock-api.onrender.com";
// // ของเดิมฝัง URL ของ Render ไว้ตายตัว
// // ของใหม่ยอมให้อ่านค่าจาก Environment Variable ก่อน ถ้าไม่มีค่อยใช้ URL สำรอง (ทำให้ตอนเทสในเครื่องสลับไปชี้ local/mock ได้ง่าย)

// async function fetchWithTimeout(url: string, init?: RequestInit, ms = 8000) {
//   const controller = new AbortController();
//   const timer = setTimeout(() => controller.abort(), ms);

//   try {
//     return await fetch(url, { ...init, signal: controller.signal });
//   } finally {
//     clearTimeout(timer);
//   }
// }

// export const getCourses = async (): Promise<courses[]> => {
//   try {
//     const res = await fetchWithTimeout(`${API_URL}/courses`, {
//       next: { revalidate: 60 },
//     });
//     if (!res.ok) return [];
//     return res.json();
//   } catch {
//     return [];
//   }
// };

// export const getCategories = async (): Promise<categories | []> => {
//   try {
//     const res = await fetchWithTimeout(
//       `${API_URL}/categories`,
//       { cache: "no-store" },
//       8000,
//     );
//     if (!res.ok) return [];
//     return res.json();
//   } catch {
//     return [];
//   }
// };

import { courses, categories } from "@/types/courses";

// const API_URL = "https://courses-mock-api.onrender.com";
const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://courses-mock-api.onrender.com";

export const getCourses = async (): Promise<courses[]> => {
  const res = await fetch(`${API_URL}/courses`);
  if (!res.ok) {
    throw new Error("ดึงข้อมูลคอร์สไม่สำเร็จ");
  }

  return res.json();
};

export const getCategories = async (): Promise<categories> => {
  const res = await fetch(`${API_URL}/categories`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("ดึงข้อมูลหมวดหมู่ไม่สำเร็จ");
  }

  return res.json();
};
