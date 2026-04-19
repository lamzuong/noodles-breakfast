import type { ShopSettings } from "@noodles/shared";
import type { Locale } from "@/lib/i18n";
import { messages, pickLang } from "@/lib/i18n";

export function Hero({
  shop,
  locale,
}: {
  shop: ShopSettings;
  locale: Locale;
}) {
  const t = messages[locale];
  const name = pickLang(locale, shop.nameVi, shop.nameEn);
  const tagline = pickLang(locale, shop.taglineVi, shop.taglineEn);
  const hours = pickLang(locale, shop.hoursVi, shop.hoursEn);
  const address = pickLang(locale, shop.addressVi, shop.addressEn);

  return (
    <section className="mx-auto max-w-7xl px-6 pt-10 pb-16 md:pt-16 md:pb-24">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shop.heroImageUrl}
            alt={name}
            className="h-[420px] w-full object-cover"
          />
        </div>

        <div className="md:pl-4">
          <h1 className="font-serif text-5xl font-bold leading-tight text-dark md:text-6xl">
            {name}
          </h1>
          <p className="mt-4 font-serif text-xl italic text-body/80">
            {tagline}
          </p>
          <div className="mt-5 h-[3px] w-16 bg-red" />

          <dl className="mt-8 space-y-4 text-[15px]">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                {t.hero.hours}
              </dt>
              <dd className="mt-1 text-body">{hours}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                {t.hero.address}
              </dt>
              <dd className="mt-1 text-body">{address}</dd>
            </div>
          </dl>

          <a
            href={`tel:${shop.phone}`}
            className="mt-8 inline-flex items-center rounded-lg bg-red px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[color:var(--color-red-hover)]"
          >
            {t.cta.call}
          </a>
        </div>
      </div>
    </section>
  );
}
