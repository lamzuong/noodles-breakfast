import Link from "next/link";
import { formatVnd, type MenuItem } from "@noodles/shared";
import type { Locale } from "@/lib/i18n";
import { pickLang } from "@/lib/i18n";

export function MenuCard({
  item,
  locale,
}: {
  item: MenuItem;
  locale: Locale;
}) {
  const name = pickLang(locale, item.nameVi, item.nameEn);
  const description = pickLang(locale, item.descriptionVi, item.descriptionEn);

  return (
    <Link
      href={`/thuc-don/${item.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
    >
      <div className="aspect-[4/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.imageUrl}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-bold text-dark">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-body/80">
          {description}
        </p>
        <p className="mt-4 text-xl font-bold text-red">
          {formatVnd(item.priceVnd)}
        </p>
      </div>
    </Link>
  );
}
