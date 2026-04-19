import { getShop } from "@/lib/api";
import { getLocale } from "@/lib/get-locale";
import { messages, pickLang } from "@/lib/i18n";

export default async function ContactPage() {
  const [shop, locale] = await Promise.all([getShop(), getLocale()]);
  const t = messages[locale];
  const address = pickLang(locale, shop.addressVi, shop.addressEn);
  const hours = pickLang(locale, shop.hoursVi, shop.hoursEn);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address,
  )}`;

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <header className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-muted">
          {t.contact.subtitle}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-dark md:text-5xl">
          {t.contact.heading}
        </h1>
        <div className="mx-auto mt-4 h-[3px] w-16 bg-red" />
      </header>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="space-y-6 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5">
          <ContactRow
            icon="📍"
            label={t.contact.address}
            value={address}
            actionHref={mapUrl}
            actionLabel={t.contact.directions}
          />
          <div className="h-px bg-[color:var(--color-border)]" />
          <ContactRow
            icon="📞"
            label={t.contact.phone}
            value={shop.phoneDisplay}
            actionHref={`tel:${shop.phone}`}
            actionLabel={t.contact.cta}
            actionPrimary
          />
          <div className="h-px bg-[color:var(--color-border)]" />
          <ContactRow icon="🕒" label={t.contact.hours} value={hours} />
        </div>

        <div className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/5">
          <iframe
            title={address}
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              address,
            )}&output=embed`}
            className="h-full min-h-[360px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  actionHref,
  actionLabel,
  actionPrimary,
}: {
  icon: string;
  label: string;
  value: string;
  actionHref?: string;
  actionLabel?: string;
  actionPrimary?: boolean;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="text-2xl leading-none">{icon}</div>
      <div className="flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
          {label}
        </p>
        <p className="mt-1 text-dark">{value}</p>
        {actionHref && actionLabel && (
          <a
            href={actionHref}
            target={actionHref.startsWith("http") ? "_blank" : undefined}
            rel={actionHref.startsWith("http") ? "noreferrer" : undefined}
            className={`mt-3 inline-flex rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              actionPrimary
                ? "bg-red text-white hover:bg-[color:var(--color-red-hover)]"
                : "border border-[color:var(--color-border)] text-dark hover:bg-cream"
            }`}
          >
            {actionLabel}
          </a>
        )}
      </div>
    </div>
  );
}
