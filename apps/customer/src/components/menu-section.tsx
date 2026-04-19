import { MenuCard } from "@/components/menu-card";
import type { MenuItem } from "@noodles/shared";
import type { Locale } from "@/lib/i18n";
import { messages } from "@/lib/i18n";

export function MenuSection({
  items,
  locale,
}: {
  items: MenuItem[];
  locale: Locale;
}) {
  const t = messages[locale];

  return (
    <section id="thuc-don" className="mx-auto max-w-7xl px-6 pb-20">
      <div className="text-center">
        <h2 className="font-serif text-4xl font-bold text-dark md:text-5xl">
          {t.menu.heading}
        </h2>
        <div className="mx-auto mt-3 h-[3px] w-16 bg-red" />
        <p className="mt-4 text-sm text-muted">{t.menu.subtitle}</p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} locale={locale} />
        ))}
      </div>
    </section>
  );
}
