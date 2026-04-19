"use client";

import Link from "next/link";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { formatVnd, type MenuItem } from "@noodles/shared";
import { deleteDishAction } from "@/app/dashboard/actions";

export function MenuTable({ items }: { items: MenuItem[] }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-surface ring-1 ring-black/5">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-[color:var(--color-border)] bg-cream text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-3 w-10">#</th>
            <th className="px-4 py-3 w-20">Ảnh</th>
            <th className="px-4 py-3">Tên món</th>
            <th className="px-4 py-3">Mô tả</th>
            <th className="px-4 py-3 w-28">Giá</th>
            <th className="px-4 py-3 whitespace-nowrap">Trạng thái</th>
            <th className="px-4 py-3 w-24 whitespace-nowrap text-right">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td
                colSpan={7}
                className="px-4 py-16 text-center text-sm text-muted"
              >
                Chưa có món nào. Nhấn "Thêm món mới" để bắt đầu.
              </td>
            </tr>
          )}
          {items.map((item, idx) => (
            <Row key={item.id} item={item} index={idx + 1} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Row({ item, index }: { item: MenuItem; index: number }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function onDelete() {
    if (!confirm(`Xóa món "${item.nameVi}"?`)) return;
    startTransition(async () => {
      await deleteDishAction(item.id);
      router.refresh();
    });
  }

  return (
    <tr className="border-b border-[color:var(--color-border)] last:border-b-0 hover:bg-cream/50 [&>td]:align-middle">
      <td className="px-4 py-3 text-muted">{index}</td>
      <td className="px-4 py-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.imageUrl}
          alt={item.nameVi}
          className="h-12 w-12 rounded-lg object-cover"
        />
      </td>
      <td className="min-w-[200px] px-4 py-3">
        <div className="font-semibold text-dark">{item.nameVi}</div>
        <div className="text-xs text-muted">{item.nameEn}</div>
      </td>
      <td className="px-4 py-3">
        <div className="line-clamp-1 text-dark">{item.descriptionVi}</div>
        <div className="line-clamp-1 text-xs text-muted">
          {item.descriptionEn}
        </div>
      </td>
      <td className="whitespace-nowrap px-4 py-3 font-semibold text-dark">
        {formatVnd(item.priceVnd)}
      </td>
      <td className="px-4 py-3">
        {item.available ? (
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Còn món
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-red/10 px-2.5 py-1 text-xs font-semibold text-red">
            <span className="h-1.5 w-1.5 rounded-full bg-red" />
            Hết món
          </span>
        )}
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-2">
          <Link
            href={`/dashboard/dishes/${item.id}/edit`}
            aria-label="Sửa"
            className="rounded-md p-1.5 text-muted hover:bg-cream hover:text-dark"
          >
            <PencilIcon className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={onDelete}
            disabled={isPending}
            aria-label="Xóa"
            className="rounded-md p-1.5 text-red hover:bg-red/10 disabled:opacity-50"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      </td>
    </tr>
  );
}

function PencilIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

function TrashIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    </svg>
  );
}
