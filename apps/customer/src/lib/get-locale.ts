import "server-only";
import { cookies } from "next/headers";
import { LOCALE_COOKIE, type Locale } from "./i18n";

export async function getLocale(): Promise<Locale> {
  const jar = await cookies();
  const val = jar.get(LOCALE_COOKIE)?.value;
  return val === "en" ? "en" : "vi";
}
