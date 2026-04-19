"use server";

import { PutObjectCommand } from "@aws-sdk/client-s3";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { AboutPage, MenuItem, ShopSettings } from "@noodles/shared";
import * as api from "@/lib/admin-api";
import { createS3Client, loadS3Config } from "@/lib/s3";

export async function uploadImageAction(
  formData: FormData,
): Promise<{ url: string }> {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("no_file");
  }
  if (!file.type.startsWith("image/")) {
    throw new Error("not_an_image");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("file_too_large"); // 5MB cap
  }

  const cfg = loadS3Config();
  const client = createS3Client(cfg);

  const ext = (file.name.split(".").pop() ?? "bin").toLowerCase();
  const key = `dishes/${crypto.randomUUID()}.${ext}`;
  const body = Buffer.from(await file.arrayBuffer());

  await client.send(
    new PutObjectCommand({
      Bucket: cfg.bucket,
      Key: key,
      Body: body,
      ContentType: file.type,
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );

  return { url: `${cfg.publicUrlBase}/${key}` };
}

export async function deleteDishAction(id: string) {
  await api.deleteMenuItem(id);
  revalidatePath("/dashboard");
  revalidatePath("/");
}

export async function saveShopAction(payload: Partial<ShopSettings>) {
  await api.updateShopSettings(payload);
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function saveAboutAction(payload: Partial<AboutPage>) {
  await api.updateAboutPage(payload);
  revalidatePath("/dashboard/about");
  revalidatePath("/gioi-thieu"); // customer site
  return { ok: true };
}

export async function changePasswordAction(
  currentPassword: string,
  newPassword: string,
): Promise<{ ok: true } | { error: string }> {
  try {
    await api.changePassword(currentPassword, newPassword);
    return { ok: true };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "unknown_error" };
  }
}

export async function createDishAction(payload: Partial<MenuItem>) {
  await api.createMenuItem(payload);
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function updateDishAction(
  id: string,
  payload: Partial<MenuItem>,
) {
  await api.updateMenuItem(id, payload);
  revalidatePath("/dashboard");
  redirect("/dashboard");
}
