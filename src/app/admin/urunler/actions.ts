"use server";
/* eslint-disable @typescript-eslint/no-unused-vars */

import { DEMO_MESSAGE } from "@/lib/catalog";

// Demo site: ürünler src/data/catalog.ts dosyasından gelir, panelden değiştirilemez.

export async function createProduct(_formData: FormData): Promise<{ error: string }> {
  return { error: `${DEMO_MESSAGE} Ürün eklemek için src/data/catalog.ts dosyasını düzenleyin.` };
}

export async function updateProduct(_formData: FormData): Promise<{ error: string }> {
  return { error: `${DEMO_MESSAGE} Ürünü değiştirmek için src/data/catalog.ts dosyasını düzenleyin.` };
}

export async function deleteProduct(_formData: FormData): Promise<{ error: string }> {
  return { error: DEMO_MESSAGE };
}
