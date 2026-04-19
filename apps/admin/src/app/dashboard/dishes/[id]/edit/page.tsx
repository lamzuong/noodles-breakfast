import Link from "next/link";
import { notFound } from "next/navigation";
import { DishForm } from "@/components/admin/dish-form";
import { getMenuItem } from "@/lib/admin-api";

export default async function EditDishPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let item;
  try {
    item = await getMenuItem(id);
  } catch {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <nav className="flex items-center gap-2 text-sm text-muted">
        <Link href="/dashboard" className="hover:text-red">
          ← Quản lý thực đơn
        </Link>
        <span className="text-muted/60">/</span>
        <span className="text-body">Sửa món</span>
      </nav>

      <h1 className="mt-2 font-serif text-3xl font-bold text-dark">
        Sửa món: {item.nameVi}
      </h1>

      <div className="mt-8">
        <DishForm item={item} />
      </div>
    </div>
  );
}
