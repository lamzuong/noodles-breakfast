"use client";

import { useState, useTransition } from "react";
import type { ShopSettings } from "@noodles/shared";
import { saveShopAction } from "@/app/dashboard/actions";

export function ShopSettingsForm({ shop }: { shop: ShopSettings }) {
  const [values, setValues] = useState(shop);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  function update<K extends keyof ShopSettings>(key: K, v: ShopSettings[K]) {
    setValues((prev) => ({ ...prev, [key]: v }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    startTransition(async () => {
      try {
        await saveShopAction(values);
        setMessage("Đã lưu ✓");
      } catch {
        setMessage("Lưu thất bại. Thử lại.");
      }
    });
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl bg-surface p-8 ring-1 ring-black/5"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Field
          label="Tên cửa hàng (Tiếng Việt)"
          value={values.nameVi}
          onChange={(v) => update("nameVi", v)}
        />
        <Field
          label="Shop Name (English)"
          value={values.nameEn}
          onChange={(v) => update("nameEn", v)}
        />
        <Field
          label="Địa chỉ (Tiếng Việt)"
          value={values.addressVi}
          onChange={(v) => update("addressVi", v)}
        />
        <Field
          label="Address (English)"
          value={values.addressEn}
          onChange={(v) => update("addressEn", v)}
        />
        <Field
          label="Số điện thoại"
          value={values.phone}
          onChange={(v) => update("phone", v)}
          type="tel"
        />
        <Field
          label="Hiển thị số điện thoại"
          value={values.phoneDisplay}
          onChange={(v) => update("phoneDisplay", v)}
        />
        <Field
          label="Giờ mở cửa (Tiếng Việt)"
          value={values.hoursVi}
          onChange={(v) => update("hoursVi", v)}
        />
        <Field
          label="Opening Hours (English)"
          value={values.hoursEn}
          onChange={(v) => update("hoursEn", v)}
        />
      </div>

      <div className="mt-6 flex items-center justify-end gap-4">
        {message && (
          <span className="text-sm text-muted">{message}</span>
        )}
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:opacity-60"
        >
          {isPending ? "Đang lưu..." : "💾 Lưu thay đổi"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="font-semibold text-dark">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-lg border border-[color:var(--color-border)] bg-input px-4 py-2.5 text-sm text-dark outline-none focus:border-red focus:bg-white"
      />
    </label>
  );
}
