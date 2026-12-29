import Courses from "@/components/courses/Courses";

// searchParams มาจาก Next.js App Router ที่ส่งค่า Query String จาก URL เข้ามาให้ page.tsx ตอนเปิดหน้านั้น
// หลักการเดียวกับตอนทำ dynamice "รับค่าจาก URL แล้วเอามาเปลี่ยนสิ่งที่แสดงในหน้า" แค่เปลี่ยนจาก ชิ้นส่วนของเส้นทาง (Path) มาเป็น ตัวกรองต่อท้าย (Query String)
interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

async function page({ searchParams }: PageProps) {
  // Next.js รุ่นใหม่ searchParams เป็น Promise จึงต้อง await searchParams แล้วค่อย destructure เอา category ออกมา
  const { category } = await searchParams;

  return (
    <div className="max-w-5xl mx-auto px-6 pt-20 pb-10 w-full">
      {/* initialCategory เป็นชื่อ prop ที่คุณตั้งขึ้นเอง เพื่อใช้ส่งค่าcategory */}
      <Courses initialCategory={category} />
    </div>
  );
}

export default page;
