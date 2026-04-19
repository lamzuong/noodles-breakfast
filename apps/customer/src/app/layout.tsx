import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getShop } from "@/lib/api";
import { getLocale } from "@/lib/get-locale";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Noodles Breakfast — Hương vị phở Việt Nam đích thực",
  description:
    "Quán phở sáng — nước dùng ninh xương 12 tiếng, bánh phở mềm, rau thơm tươi.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [shop, locale] = await Promise.all([getShop(), getLocale()]);

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-cream text-body"
      >
        <SiteHeader shop={shop} locale={locale} />
        <main className="flex-1">{children}</main>
        <SiteFooter shop={shop} locale={locale} />
      </body>
    </html>
  );
}
