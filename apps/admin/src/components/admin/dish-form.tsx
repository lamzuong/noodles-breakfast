"use client";

import Link from "next/link";
import { useRef, useState, useTransition } from "react";
import type { DishSize, MenuItem } from "@noodles/shared";
import {
  createDishAction,
  updateDishAction,
  uploadImageAction,
} from "@/app/dashboard/actions";

type FormState = {
  nameVi: string;
  nameEn: string;
  descriptionVi: string;
  descriptionEn: string;
  imageUrl: string;
  priceVnd: number;
  sizes: DishSize[];
  hasSizes: boolean;
  sortOrder: number;
  available: boolean;
  prepTimeMin: number | null;
  ingredientVi: string;
  ingredientEn: string;
  caloriesKcal: number | null;
  tags: string[];
};

function toState(item?: MenuItem): FormState {
  return {
    nameVi: item?.nameVi ?? "",
    nameEn: item?.nameEn ?? "",
    descriptionVi: item?.descriptionVi ?? "",
    descriptionEn: item?.descriptionEn ?? "",
    imageUrl: item?.imageUrl ?? "",
    priceVnd: item?.priceVnd ?? 0,
    sizes:
      item?.sizes && item.sizes.length > 0
        ? item.sizes
        : [
            { labelVi: "Nhỏ", labelEn: "Small", priceVnd: 35000 },
            { labelVi: "Vừa", labelEn: "Medium", priceVnd: 45000 },
            { labelVi: "Lớn", labelEn: "Large", priceVnd: 55000 },
          ],
    hasSizes: !!(item?.sizes && item.sizes.length > 0),
    sortOrder: item?.sortOrder ?? 0,
    available: item?.available ?? true,
    prepTimeMin: item?.prepTimeMin ?? null,
    ingredientVi: item?.ingredientVi ?? "",
    ingredientEn: item?.ingredientEn ?? "",
    caloriesKcal: item?.caloriesKcal ?? null,
    tags: item?.tags ?? [],
  };
}

export function DishForm({ item }: { item?: MenuItem }) {
  const [s, setS] = useState<FormState>(toState(item));
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const isEdit = !!item;

  function update<K extends keyof FormState>(key: K, v: FormState[K]) {
    setS((prev) => ({ ...prev, [key]: v }));
  }

  function updateSize(i: number, key: keyof DishSize, v: string | number) {
    setS((prev) => ({
      ...prev,
      sizes: prev.sizes.map((size, idx) =>
        idx === i ? { ...size, [key]: v } : size,
      ),
    }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const payload: Partial<MenuItem> = {
      nameVi: s.nameVi.trim(),
      nameEn: s.nameEn.trim(),
      descriptionVi: s.descriptionVi.trim(),
      descriptionEn: s.descriptionEn.trim(),
      imageUrl: s.imageUrl.trim(),
      priceVnd: s.hasSizes ? s.sizes[1]?.priceVnd ?? s.priceVnd : s.priceVnd,
      sizes: s.hasSizes ? s.sizes : null,
      sortOrder: s.sortOrder,
      available: s.available,
      tags: s.tags,
      prepTimeMin: s.prepTimeMin,
      ingredientVi: s.ingredientVi.trim() || null,
      ingredientEn: s.ingredientEn.trim() || null,
      caloriesKcal: s.caloriesKcal,
    };

    startTransition(async () => {
      try {
        if (isEdit) {
          await updateDishAction(item!.id, payload);
        } else {
          await createDishAction(payload);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "unknown_error");
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8 md:grid-cols-[280px_1fr]">
      <ImageBlock url={s.imageUrl} onChange={(v) => update("imageUrl", v)} />

      <div className="rounded-2xl bg-surface p-8 ring-1 ring-black/5">
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Tên món (Tiếng Việt)"
            required
            value={s.nameVi}
            onChange={(v) => update("nameVi", v)}
            placeholder="VD: Phở bò tái"
          />
          <Field
            label="Dish Name (English)"
            required
            value={s.nameEn}
            onChange={(v) => update("nameEn", v)}
            placeholder="E.g. Rare Beef Pho"
          />
          <TextArea
            label="Mô tả (Tiếng Việt)"
            value={s.descriptionVi}
            onChange={(v) => update("descriptionVi", v)}
            placeholder="VD: Phở bò truyền thống với nước dùng thơm ngon..."
          />
          <TextArea
            label="Description (English)"
            value={s.descriptionEn}
            onChange={(v) => update("descriptionEn", v)}
            placeholder="E.g. Traditional beef pho with aromatic broth..."
          />
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-dark">Giá (VNĐ)</span>
            <label className="inline-flex items-center gap-2 text-sm text-dark">
              <span>Chia theo khẩu phần</span>
              <Toggle
                checked={s.hasSizes}
                onChange={(v) => update("hasSizes", v)}
              />
            </label>
          </div>

          {s.hasSizes ? (
            <div className="mt-3 grid grid-cols-3 gap-3">
              {s.sizes.map((size, i) => (
                <div key={i}>
                  <label className="text-xs font-semibold text-muted">
                    {size.labelVi} ({size.labelEn})
                  </label>
                  <div className="relative mt-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted">
                      đ
                    </span>
                    <input
                      type="number"
                      value={size.priceVnd}
                      onChange={(e) =>
                        updateSize(i, "priceVnd", Number(e.target.value))
                      }
                      className="w-full rounded-lg border border-[color:var(--color-border)] bg-input py-2.5 pl-7 pr-3 text-sm outline-none focus:border-red focus:bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="relative mt-3">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted">
                đ
              </span>
              <input
                type="number"
                required
                value={s.priceVnd}
                onChange={(e) => update("priceVnd", Number(e.target.value))}
                className="w-full rounded-lg border border-[color:var(--color-border)] bg-input py-2.5 pl-7 pr-3 text-sm outline-none focus:border-red focus:bg-white"
                placeholder="45000"
              />
            </div>
          )}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Field
            type="number"
            label="Thứ tự hiển thị"
            value={String(s.sortOrder)}
            onChange={(v) => update("sortOrder", Number(v))}
          />
          <label className="block text-sm">
            <span className="font-semibold text-dark">Trạng thái</span>
            <div className="mt-2 inline-flex items-center gap-3">
              <Toggle
                checked={s.available}
                onChange={(v) => update("available", v)}
              />
              <span className="text-sm text-dark">
                {s.available ? "Còn món" : "Hết món"}
              </span>
            </div>
          </label>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <Field
            type="number"
            label="⏱️ Thời gian chuẩn bị (tùy chọn)"
            value={s.prepTimeMin == null ? "" : String(s.prepTimeMin)}
            onChange={(v) => update("prepTimeMin", v === "" ? null : Number(v))}
            placeholder="VD: 15"
            suffix="phút"
          />
          <Field
            label="🥩 Nguyên liệu chính (tùy chọn)"
            value={s.ingredientVi}
            onChange={(v) => update("ingredientVi", v)}
            placeholder="VD: Bò tái"
          />
          <Field
            type="number"
            label="🔥 Năng lượng (kcal, tùy chọn)"
            value={s.caloriesKcal == null ? "" : String(s.caloriesKcal)}
            onChange={(v) => update("caloriesKcal", v === "" ? null : Number(v))}
            placeholder="VD: 350"
          />
        </div>

        {error && (
          <p className="mt-4 rounded-md bg-red/10 px-3 py-2 text-xs text-red">
            {error}
          </p>
        )}

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-[color:var(--color-border)] pt-6">
          <Link
            href="/dashboard"
            className="rounded-lg border border-[color:var(--color-border)] bg-surface px-5 py-2.5 text-sm font-semibold text-dark hover:bg-cream"
          >
            Hủy bỏ
          </Link>
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[color:var(--color-red-hover)] disabled:opacity-60"
          >
            {isPending ? "Đang lưu..." : isEdit ? "💾 Cập nhật" : "💾 Lưu món ăn"}
          </button>
        </div>
      </div>
    </form>
  );
}

function ImageBlock({
  url,
  onChange,
}: {
  url: string;
  onChange: (v: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  async function handleFile(file: File) {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn tệp hình ảnh.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Tệp vượt quá 5 MB.");
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { url: uploaded } = await uploadImageAction(fd);
      onChange(uploaded);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "upload_failed";
      setError(
        msg.includes("S3 not configured")
          ? "S3 chưa cấu hình (xem .env.local)"
          : `Tải lên thất bại: ${msg}`,
      );
    } finally {
      setUploading(false);
    }
  }

  function onPick() {
    inputRef.current?.click();
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold text-dark">Hình ảnh món ăn</h2>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={onPick}
        className={`cursor-pointer rounded-2xl border-2 border-dashed bg-surface p-6 transition-colors ${
          dragOver
            ? "border-red bg-red/5"
            : "border-[color:var(--color-border)] hover:border-red/60"
        }`}
      >
        {uploading ? (
          <div className="flex aspect-square flex-col items-center justify-center text-center text-sm text-muted">
            <span className="text-3xl">⏳</span>
            <p className="mt-2">Đang tải lên S3...</p>
          </div>
        ) : url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={url}
            alt=""
            className="aspect-square w-full rounded-lg object-cover"
          />
        ) : (
          <div className="flex aspect-square flex-col items-center justify-center text-center text-sm text-muted">
            <span className="text-3xl">☁️</span>
            <p className="mt-3 font-semibold text-dark">
              Kéo thả hình ảnh vào đây
            </p>
            <p className="mt-1 text-xs">hoặc</p>
            <span className="mt-3 rounded-lg border border-[color:var(--color-border)] bg-white px-4 py-1.5 text-xs font-semibold text-dark">
              Chọn tệp
            </span>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = ""; // allow re-pick same file
        }}
      />

      <details className="mt-3">
        <summary className="cursor-pointer text-xs text-muted hover:text-dark">
          hoặc dùng URL có sẵn
        </summary>
        <input
          type="url"
          value={url}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://..."
          className="mt-2 w-full rounded-lg border border-[color:var(--color-border)] bg-input px-4 py-2.5 text-sm outline-none focus:border-red focus:bg-white"
        />
      </details>

      {error && (
        <p className="mt-2 rounded-md bg-red/10 px-3 py-2 text-xs text-red">
          {error}
        </p>
      )}

      <p className="mt-2 text-xs text-muted">
        PNG, JPG tối đa 5 MB. Lưu trên S3.
      </p>
    </div>
  );
}

function Field({
  label,
  required,
  value,
  onChange,
  type = "text",
  placeholder,
  suffix,
}: {
  label: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  suffix?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="font-semibold text-dark">
        {label} {required && <span className="text-red">*</span>}
      </span>
      <div className="relative mt-2">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className="w-full rounded-lg border border-[color:var(--color-border)] bg-input px-4 py-2.5 text-sm text-dark outline-none focus:border-red focus:bg-white"
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted">
            {suffix}
          </span>
        )}
      </div>
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm md:col-span-1">
      <span className="font-semibold text-dark">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="mt-2 w-full rounded-lg border border-[color:var(--color-border)] bg-input px-4 py-2.5 text-sm text-dark outline-none focus:border-red focus:bg-white"
      />
    </label>
  );
}

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        checked ? "bg-emerald-500" : "bg-muted/40"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-5" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}
