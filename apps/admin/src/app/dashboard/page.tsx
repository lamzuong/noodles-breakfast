import Link from "next/link";
import { MenuTable } from "@/components/admin/menu-table";
import { ShopSettingsForm } from "@/components/admin/shop-settings-form";
import { getShopSettings, listMenuItems } from "@/lib/admin-api";

export default async function DashboardPage() {
  const [items, shop] = await Promise.all([listMenuItems(), getShopSettings()]);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-6 py-10">
      <section>
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-3xl font-bold text-dark">
            Quản lý thực đơn
          </h1>
          <Link
            href="/dashboard/dishes/new"
            className="inline-flex items-center gap-2 rounded-lg bg-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[color:var(--color-red-hover)]"
          >
            + Thêm món mới
          </Link>
        </div>
        <div className="mt-6">
          <MenuTable items={items} />
        </div>
        <p className="mt-3 text-xs text-muted">Hiển thị {items.length} món</p>
      </section>

      <section>
        <h2 className="font-serif text-3xl font-bold text-dark">
          Cài đặt cửa hàng
        </h2>
        <div className="mt-6">
          <ShopSettingsForm shop={shop} />
        </div>
      </section>
    </div>
  );
}
