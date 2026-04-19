import { MenuCard } from "@/components/menu-card";
import { getMenu } from "@/lib/api";
import { getLocale } from "@/lib/get-locale";
import { messages } from "@/lib/i18n";

export default async function MenuPage() {
  const [items, locale] = await Promise.all([getMenu(), getLocale()]);
  const t = messages[locale];

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center">
        <h1 className="font-serif text-4xl font-bold text-dark md:text-5xl">
          {t.menu.heading}
        </h1>
        <div className="mx-auto mt-3 h-[3px] w-16 bg-red" />
        <p className="mt-4 text-sm text-muted">{t.menu.subtitle}</p>
      </div>

      {items.length === 0 ? (
        <p className="mt-16 text-center text-sm text-muted">{t.menu.empty}</p>
      ) : (
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} locale={locale} />
          ))}
        </div>
      )}
    </section>
  );
}
