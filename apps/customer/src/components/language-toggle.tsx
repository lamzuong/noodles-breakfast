"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { Locale } from "@/lib/i18n";

export function LanguageToggle({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  async function switchTo(next: Locale) {
    if (next === locale) return;
    await fetch("/api/locale", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ locale: next }),
    });
    startTransition(() => router.refresh());
  }

  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center rounded-full border border-[color:var(--color-border)] bg-white text-xs font-semibold"
    >
      <LocaleButton
        code="vi"
        active={locale === "vi"}
        onClick={() => switchTo("vi")}
        disabled={isPending}
      />
      <LocaleButton
        code="en"
        active={locale === "en"}
        onClick={() => switchTo("en")}
        disabled={isPending}
      />
    </div>
  );
}

function LocaleButton({
  code,
  active,
  onClick,
  disabled,
}: {
  code: "vi" | "en";
  active: boolean;
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      disabled={disabled}
      className={`rounded-full px-3 py-1 transition-colors ${
        active ? "bg-red text-white" : "text-body/70 hover:text-red"
      }`}
    >
      {code.toUpperCase()}
    </button>
  );
}
