import React from "react";
import Image from "next/image";
import { links } from "@/utils/links";
import Link from "next/link";
import { getCategories } from "@/services/courseService";
import { IoIosCall } from "react-icons/io";
import { IoIosMail } from "react-icons/io";

async function Footer() {
  const categoriess = await getCategories();
  return (
    <div className=" border-t-2 bg-sky-100 dark:bg-slate-800 border-blue-600 pt-3 ">
      <div className="max-w-5xl mx-auto w-full px-6 flex flex-col gap-y-2.5 md:grid grid-cols-12 py-3 ">
        <div className="hidden md:block col-span-3">
          <Link href={"/"} className="flex items-center">
            <Image
              src="/Logo-web.png"
              alt="Logo"
              width={1980}
              height={1080}
              className="w-17 h-17 "
            />
            <h1 className="font-bold text-2xl text-blue-900/70 dark:text-blue-600/90">
              Code Craft
            </h1>
          </Link>
        </div>

        <div className="col-span-3">
          <h4 className="text-lg font-semibold text-blue-900/70 dark:text-blue-600/90">
            เมนู
          </h4>

          {links.map((item, index) => (
            <Link key={index} href={item.href}>
              <p className="text-slate-700 dark:text-slate-300 text-base transition duration-300 ease-out hover:text-blue-600">
                {item.label}
              </p>
            </Link>
          ))}
        </div>
        <div className="col-span-3">
          <h4 className="text-lg font-semibold text-blue-900/70 dark:text-blue-600/90">
            หมวดหมู่
          </h4>
          {categoriess.map((url, index) => (
            <Link
              key={index}
              // Next.js เห็นว่ามี ?category=${encodeURIComponent(url)}ต่อท้าย URL จึงแพ็กก้อนนั้นเป็น searchParams แล้วส่งให้ page.tsx โฟรเดอร์ my-courses
              // ?category=...: เครื่องหมาย ? คือจุดเริ่มของ Query String (พารามิเตอร์ต่อท้าย URL) ส่วน category คือชื่อคีย์ที่คุณตั้งเองว่า "เดี๋ยวปลายทางให้มารอรับชื่อนี้นะ"
              // encodeURIComponent(url): ตัวแปลงข้อความให้ปลอดภัยสำหรับแปะบน URL เช่น ถ้าค่าที่ส่งมีช่องว่าง, เครื่องหมาย &, / หรืออักขระพิเศษ มันจะแปลงเป็นรหัส URL (เช่น ช่องว่างเป็น %20) เพื่อไม่ให้เบราว์เซอร์เข้าใจผิดว่า URL ขาดกลางคัน
              // encodeURIComponent = เปลี่ยนตัวอักษรที่ใส่ใน URL ไม่ได้หรือมีความหมายพิเศษ ให้เป็นรหัส %xx เพื่อให้ค่าไปถึงปลายทางครบถ้วน
              // หลักการเดียวกับตอนทำ dynamice "รับค่าจาก URL แล้วเอามาเปลี่ยนสิ่งที่แสดงในหน้า" แค่เปลี่ยนจาก ชิ้นส่วนของเส้นทาง (Path) มาเป็น ตัวกรองต่อท้าย (Query String)
              href={`/my-courses?category=${encodeURIComponent(url)}`}
              // อารมเหมือนส่งเเละเปิด ?category=${categories}
              className="flex flex-col text-slate-700 dark:text-slate-300 text-base transition duration-300 ease-out hover:text-blue-600"
            >
              {url}
            </Link>
          ))}
        </div>
        <div className="col-span-3">
          <h4 className="text-lg font-semibold text-blue-900/70 dark:text-blue-600/90">
            ติดต่อ
          </h4>
          <p className="text-slate-700 dark:text-slate-300 flex gap-1.5 items-center text-base">
            <IoIosCall className="text-slate-500 dark:text-slate-300" />
            12-123-12-121
          </p>
          <p className="text-slate-700 dark:text-slate-300 flex gap-1.5 items-center text-base">
            <IoIosMail className="text-slate-500 dark:text-slate-300" />
            codecraft.th@gmail.com
          </p>
        </div>
      </div>
      <div className="bg-blue-600 py-2">
        <p className="text-white text-xs md:text-sm text-center">
          ©2026 Code Craft | Built with Next.js & Tailwind CSS
        </p>
      </div>
    </div>
  );
}

export default Footer;
