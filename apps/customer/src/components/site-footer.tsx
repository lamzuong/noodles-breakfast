import Link from "next/link";
import type { ShopSettings } from "@noodles/shared";
import type { Locale } from "@/lib/i18n";
import { messages, pickLang } from "@/lib/i18n";

export function SiteFooter({
  shop,
  locale,
}: {
  shop: ShopSettings;
  locale: Locale;
}) {
  const t = messages[locale];
  const shopName = pickLang(locale, shop.nameVi, shop.nameEn);
  const address = pickLang(locale, shop.addressVi, shop.addressEn);
  const hours = pickLang(locale, shop.hoursVi, shop.hoursEn);

  const quickLinks = [
    { href: "/", label: t.nav.home },
    { href: "/thuc-don", label: t.nav.menu },
    { href: "/gioi-thieu", label: t.nav.about },
    { href: "/lien-he", label: t.nav.contact },
  ];

  return (
    <footer className="mt-auto bg-dark text-white/80">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="font-serif text-2xl font-bold text-white">
              {shopName}
            </h3>
            <p className="mt-3 text-sm leading-relaxed">{t.footer.tagline}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.contact}
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>{address}</li>
              <li>
                <a href={`tel:${shop.phone}`} className="hover:text-white">
                  {shop.phoneDisplay}
                </a>
              </li>
              <li>{hours}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/60">
          © 2026 {shopName}. {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
