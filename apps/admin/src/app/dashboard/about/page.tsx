import Link from "next/link";
import { AboutForm } from "@/components/admin/about-form";
import { getAboutPage } from "@/lib/admin-api";

export default async function AdminAboutPage() {
  const about = await getAboutPage();

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <nav className="flex items-center gap-2 text-sm text-muted">
        <Link href="/dashboard" className="hover:text-red">
          ← Bảng điều khiển
        </Link>
        <span className="text-muted/60">/</span>
        <span className="text-body">Trang giới thiệu</span>
      </nav>

      <h1 className="mt-2 font-serif text-3xl font-bold text-dark">
        Trang giới thiệu
      </h1>
      <p className="mt-1 text-sm text-muted">
        Chỉnh sửa nội dung hiển thị tại{" "}
        <span className="font-mono">/gioi-thieu</span> trên website khách hàng.
      </p>

      <div className="mt-8">
        <AboutForm about={about} />
      </div>
    </div>
  );
}
