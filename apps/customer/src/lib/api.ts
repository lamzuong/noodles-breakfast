import type { AboutPage, MenuItem, ShopSettings } from "@noodles/shared";

const API_URL = process.env.API_URL ?? "http://localhost:4000";

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    // revalidate every 60s in production; uncached in dev
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`API ${path} failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getMenu(): Promise<MenuItem[]> {
  const { items } = await getJson<{ items: MenuItem[] }>("/api/menu");
  return items;
}

export async function getDishBySlug(
  slug: string,
): Promise<{ item: MenuItem; related: MenuItem[] } | null> {
  try {
    return await getJson<{ item: MenuItem; related: MenuItem[] }>(
      `/api/menu/${slug}`,
    );
  } catch {
    return null;
  }
}

export async function getShop(): Promise<ShopSettings> {
  return getJson<ShopSettings>("/api/shop");
}

export async function getAbout(): Promise<AboutPage> {
  return getJson<AboutPage>("/api/about");
}
