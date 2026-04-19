import { notFound } from "next/navigation";
import Link from "next/link";
import { DishDetail } from "@/components/dish-detail";
import { MenuCard } from "@/components/menu-card";
import { getDishBySlug, getShop } from "@/lib/api";
import { getLocale } from "@/lib/get-locale";
import { messages, pickLang } from "@/lib/i18n";

type Params = { slug: string };

export default async function DishDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const [shop, data, locale] = await Promise.all([
    getShop(),
    getDishBySlug(slug),
    getLocale(),
  ]);
  if (!data) notFound();

  const { item, related } = data;
  const t = messages[locale];
  const dishName = pickLang(locale, item.nameVi, item.nameEn);

  return (
    <article className="mx-auto max-w-7xl px-6 pb-20">
      <nav className="flex items-center gap-2 pt-8 text-sm text-muted">
        <Link href="/" className="hover:text-red">
          ← {t.nav.home}
        </Link>
        <span className="text-muted/60">/</span>
        <Link href="/thuc-don" className="hover:text-red">
          {t.nav.menu}
        </Link>
        <span className="text-muted/60">/</span>
        <span className="text-body">{dishName}</span>
      </nav>

      <div className="mt-8">
        <DishDetail item={item} phone={shop.phone} locale={locale} />
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif text-3xl font-bold text-dark md:text-4xl">
            {t.detail.related}
          </h2>
          <div className="mt-3 h-[3px] w-16 bg-red" />
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <MenuCard key={r.id} item={r} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
