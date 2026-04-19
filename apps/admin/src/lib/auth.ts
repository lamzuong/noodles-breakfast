import { cookies } from "next/headers";

export const ADMIN_COOKIE = "noodles_admin_token";

export async function getAuthToken(): Promise<string | null> {
  const jar = await cookies();
  return jar.get(ADMIN_COOKIE)?.value ?? null;
}

export async function isAuthenticated(): Promise<boolean> {
  return (await getAuthToken()) !== null;
}
