import { cookies } from "next/headers";
import type { AboutPage, MenuItem, ShopSettings } from "@noodles/shared";
import { ADMIN_COOKIE } from "./auth";

const API_URL = process.env.API_URL ?? "http://localhost:4000";

async function authedFetch(path: string, init?: RequestInit) {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  return fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "content-type": "application/json",
      ...(init?.headers as Record<string, string> | undefined),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    cache: "no-store",
  });
}

export async function listMenuItems(): Promise<MenuItem[]> {
  const res = await authedFetch("/api/admin/menu");
  if (!res.ok) throw new Error(`list_menu_failed (${res.status})`);
  const data = (await res.json()) as { items: MenuItem[] };
  return data.items;
}

export async function getMenuItem(id: string): Promise<MenuItem> {
  const res = await authedFetch(`/api/admin/menu/${id}`);
  if (!res.ok) throw new Error(`get_menu_failed (${res.status})`);
  return res.json();
}

export async function createMenuItem(
  payload: Partial<MenuItem>,
): Promise<MenuItem> {
  const res = await authedFetch("/api/admin/menu", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`create_menu_failed (${res.status})`);
  return res.json();
}

export async function updateMenuItem(
  id: string,
  payload: Partial<MenuItem>,
): Promise<MenuItem> {
  const res = await authedFetch(`/api/admin/menu/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`update_menu_failed (${res.status})`);
  return res.json();
}

export async function deleteMenuItem(id: string): Promise<void> {
  const res = await authedFetch(`/api/admin/menu/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`delete_menu_failed (${res.status})`);
}

export async function getShopSettings(): Promise<ShopSettings> {
  const res = await fetch(`${API_URL}/api/shop`, { cache: "no-store" });
  if (!res.ok) throw new Error(`get_shop_failed (${res.status})`);
  return res.json();
}

export async function updateShopSettings(
  payload: Partial<ShopSettings>,
): Promise<ShopSettings> {
  const res = await authedFetch("/api/admin/shop", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`update_shop_failed (${res.status})`);
  return res.json();
}

export async function getAboutPage(): Promise<AboutPage> {
  const res = await fetch(`${API_URL}/api/about`, { cache: "no-store" });
  if (!res.ok) throw new Error(`get_about_failed (${res.status})`);
  return res.json();
}

export async function updateAboutPage(
  payload: Partial<AboutPage>,
): Promise<AboutPage> {
  const res = await authedFetch("/api/admin/about", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`update_about_failed (${res.status})`);
  return res.json();
}

export async function changePassword(
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  const res = await authedFetch("/api/admin/auth/change-password", {
    method: "POST",
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  if (res.ok) return;
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  throw new Error(data.error ?? "change_password_failed");
}
