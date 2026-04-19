import { Hero } from "@/components/hero";
import { MenuSection } from "@/components/menu-section";
import { getMenu, getShop } from "@/lib/api";
import { getLocale } from "@/lib/get-locale";

export default async function HomePage() {
  const [shop, items, locale] = await Promise.all([
    getShop(),
    getMenu(),
    getLocale(),
  ]);

  return (
    <>
      <Hero shop={shop} locale={locale} />
      <MenuSection items={items} locale={locale} />
    </>
  );
}
