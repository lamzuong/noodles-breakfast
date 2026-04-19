import Link from "next/link";
import { ChangePasswordForm } from "@/components/admin/change-password-form";

export default function ChangePasswordPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <nav className="flex items-center gap-2 text-sm text-muted">
        <Link href="/dashboard" className="hover:text-red">
          ← Bảng điều khiển
        </Link>
        <span className="text-muted/60">/</span>
        <span className="text-body">Đổi mật khẩu</span>
      </nav>

      <h1 className="mt-2 font-serif text-3xl font-bold text-dark">
        Đổi mật khẩu
      </h1>
      <p className="mt-1 text-sm text-muted">
        Mật khẩu được mã hóa (bcrypt) và lưu trong cơ sở dữ liệu.
      </p>

      <div className="mt-8">
        <ChangePasswordForm />
      </div>
    </div>
  );
}
