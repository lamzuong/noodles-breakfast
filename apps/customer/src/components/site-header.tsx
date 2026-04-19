import Link from "next/link";
import type { ShopSettings } from "@noodles/shared";
import type { Locale } from "@/lib/i18n";
import { messages, pickLang } from "@/lib/i18n";
import { LanguageToggle } from "@/components/language-toggle";
import { NavLinks } from "@/components/nav-links";
import { MobileMenu } from "@/components/mobile-menu";

export function SiteHeader({
  shop,
  locale,
}: {
  shop: ShopSettings;
  locale: Locale;
}) {
  const t = messages[locale];
  const shopName = pickLang(locale, shop.nameVi, shop.nameEn);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/thuc-don", label: t.nav.menu },
    { href: "/gioi-thieu", label: t.nav.about },
    { href: "/lien-he", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--color-border)] bg-cream/90 backdrop-blur">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link
          href="/"
          className="truncate font-serif text-xl font-bold tracking-tight text-red md:text-2xl"
        >
          {shopName}
        </Link>

        <NavLinks items={navItems} />

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle locale={locale} />
          <CallButton phone={shop.phone} label={t.cta.call} />
        </div>

        <MobileMenu
          items={navItems}
          locale={locale}
          phone={shop.phone}
          callLabel={t.cta.call}
        />
      </div>
    </header>
  );
}

function CallButton({ phone, label }: { phone: string; label: string }) {
  return (
    <a
      href={`tel:${phone}`}
      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[color:var(--color-red-hover)]"
    >
      <PhoneIcon className="h-4 w-4" />
      {label}
    </a>
  );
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
