import Link from "next/link";
import { DishForm } from "@/components/admin/dish-form";

export default function NewDishPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <nav className="flex items-center gap-2 text-sm text-muted">
        <Link href="/dashboard" className="hover:text-red">
          ← Quản lý thực đơn
        </Link>
        <span className="text-muted/60">/</span>
        <span className="text-body">Thêm món mới</span>
      </nav>

      <h1 className="mt-2 font-serif text-3xl font-bold text-dark">
        Thêm món mới
      </h1>

      <div className="mt-8">
        <DishForm />
      </div>
    </div>
  );
}
