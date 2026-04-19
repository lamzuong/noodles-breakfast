"use client";

import { useState } from "react";
import { formatVnd, type MenuItem } from "@noodles/shared";
import type { Locale } from "@/lib/i18n";
import { messages, pickLang } from "@/lib/i18n";

type TagKey = keyof typeof messages.vi.tags;

export function DishDetail({
  item,
  phone,
  locale,
}: {
  item: MenuItem;
  phone: string;
  locale: Locale;
}) {
  const t = messages[locale];
  const name = pickLang(locale, item.nameVi, item.nameEn);
  const subtitle = pickLang(locale, item.nameEn, item.nameVi);
  const description = pickLang(locale, item.descriptionVi, item.descriptionEn);
  const ingredient = pickLang(
    locale,
    item.ingredientVi ?? undefined,
    item.ingredientEn ?? undefined,
  );

  const sizes = item.sizes ?? [];
  const hasSizes = sizes.length > 0;
  const [selectedSize, setSelectedSize] = useState(() => {
    if (!hasSizes) return 0;
    const idx = sizes.findIndex((s) => s.priceVnd === item.priceVnd);
    return idx >= 0 ? idx : 0;
  });

  const activePrice = hasSizes
    ? sizes[selectedSize]?.priceVnd ?? item.priceVnd
    : item.priceVnd;

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div className="overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.imageUrl}
          alt={name}
          className="h-[520px] w-full object-cover"
        />
      </div>

      <div>
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-red/10 px-3 py-1 text-xs font-semibold text-red"
              >
                {t.tags[tag as TagKey] ?? tag}
              </span>
            ))}
          </div>
        )}

        <h1 className="mt-4 font-serif text-4xl font-bold text-dark md:text-5xl">
          {name}
        </h1>
        {subtitle !== name && (
          <p className="mt-2 font-serif text-lg italic text-muted">{subtitle}</p>
        )}

        <div className="mt-5 flex items-center gap-4">
          <span className="text-3xl font-bold text-red">
            {formatVnd(activePrice)}
          </span>
          {item.available ? (
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {t.detail.available}
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-muted">
              <span className="h-2 w-2 rounded-full bg-muted/60" />
              {t.detail.unavailable}
            </span>
          )}
        </div>

        <div className="my-6 h-px w-full bg-[color:var(--color-border)]" />

        <h3 className="text-sm font-semibold text-dark">{t.detail.description}</h3>
        <p className="mt-2 leading-relaxed text-body/90">{description}</p>

        {(item.prepTimeMin != null ||
          ingredient ||
          item.caloriesKcal != null) && (
          <>
            <div className="my-6 h-px w-full bg-[color:var(--color-border)]" />
            <div className="grid grid-cols-3 gap-4">
              {item.prepTimeMin != null && (
                <InfoCard
                  icon="⏱️"
                  label={t.detail.time}
                  value={`${item.prepTimeMin} ${t.detail.minutesShort}`}
                />
              )}
              {ingredient && (
                <InfoCard
                  icon="🥩"
                  label={t.detail.ingredient}
                  value={ingredient}
                />
              )}
              {item.caloriesKcal != null && (
                <InfoCard
                  icon="🔥"
                  label={t.detail.calories}
                  value={`${item.caloriesKcal} ${t.detail.kcal}`}
                />
              )}
            </div>
          </>
        )}

        {hasSizes && (
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-dark">
              {t.detail.chooseSize}
            </h3>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {sizes.map((s, i) => {
                const active = i === selectedSize;
                const label = pickLang(locale, s.labelVi, s.labelEn);
                return (
                  <button
                    key={`${s.labelVi}-${i}`}
                    type="button"
                    onClick={() => setSelectedSize(i)}
                    className={`rounded-lg border px-3 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? "border-red bg-red text-white"
                        : "border-[color:var(--color-border)] bg-white text-dark hover:border-red/60"
                    }`}
                  >
                    {label} · {formatVnd(s.priceVnd)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <a
          href={`tel:${phone}`}
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-red py-4 text-lg font-semibold text-white shadow-sm transition-colors hover:bg-[color:var(--color-red-hover)]"
        >
          <PhoneIcon className="h-5 w-5" />
          {t.cta.call} · {formatPhone(phone)}
        </a>
        <p className="mt-2 text-center text-xs text-muted">{t.cta.callNote}</p>
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-[color:var(--color-border)] bg-white/60 p-4 text-center">
      <div className="text-xl leading-none">{icon}</div>
      <div className="mt-2 text-sm font-semibold text-dark">{value}</div>
      <div className="mt-1 text-xs text-muted">{label}</div>
    </div>
  );
}

function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  const local = digits.startsWith("84") ? "0" + digits.slice(2) : digits;
  return local.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
}

function PhoneIcon({ className }: { className?: string }) {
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
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
