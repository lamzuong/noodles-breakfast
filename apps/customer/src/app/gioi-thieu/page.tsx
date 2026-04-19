import { getAbout, getShop } from "@/lib/api";
import { getLocale } from "@/lib/get-locale";
import { pickLang } from "@/lib/i18n";

export default async function AboutPage() {
  const [about, shop, locale] = await Promise.all([
    getAbout(),
    getShop(),
    getLocale(),
  ]);

  const heading = pickLang(locale, about.headingVi, about.headingEn);
  const subtitle = pickLang(locale, about.subtitleVi, about.subtitleEn);
  const paragraphs = pickLang(locale, about.paragraphsVi, about.paragraphsEn);
  const valuesHeading = pickLang(
    locale,
    about.valuesHeadingVi,
    about.valuesHeadingEn,
  );
  const heroSrc =
    about.heroImageUrl && about.heroImageUrl.length > 0
      ? about.heroImageUrl
      : shop.heroImageUrl;

  return (
    <article className="mx-auto max-w-5xl px-6 py-16">
      <header className="text-center">
        {subtitle && (
          <p className="text-sm font-semibold uppercase tracking-wider text-muted">
            {subtitle}
          </p>
        )}
        <h1 className="mt-3 font-serif text-4xl font-bold text-dark md:text-5xl">
          {heading}
        </h1>
        <div className="mx-auto mt-4 h-[3px] w-16 bg-red" />
      </header>

      {heroSrc && (
        <div className="mt-12 overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroSrc}
            alt={heading}
            className="h-[360px] w-full object-cover md:h-[440px]"
          />
        </div>
      )}

      {paragraphs.length > 0 && (
        <div className="mx-auto mt-12 max-w-3xl space-y-5 text-[17px] leading-relaxed text-body">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}

      {about.values.length > 0 && (
        <section className="mt-16">
          {valuesHeading && (
            <h2 className="text-center font-serif text-2xl font-bold text-dark md:text-3xl">
              {valuesHeading}
            </h2>
          )}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {about.values.map((v, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-black/5"
              >
                <div className="text-4xl">{v.icon}</div>
                <h3 className="mt-4 font-serif text-lg font-bold text-dark">
                  {pickLang(locale, v.titleVi, v.titleEn)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body/80">
                  {pickLang(locale, v.bodyVi, v.bodyEn)}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
