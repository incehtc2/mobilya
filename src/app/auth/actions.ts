"use server";
/* eslint-disable @typescript-eslint/no-unused-vars */

import { redirect } from "next/navigation";
import { DEMO_MESSAGE } from "@/lib/catalog";

// Demo site: üyelik sistemi yok. Formlar çalışır ama işlem yapılmaz.

export async function signIn(_formData: FormData): Promise<{ error: string }> {
  return { error: `${DEMO_MESSAGE} Üyelik olmadan alışveriş yapabilirsiniz.` };
}

export async function signUp(_formData: FormData): Promise<{ error?: string; success?: string }> {
  return { error: `${DEMO_MESSAGE} Üyelik olmadan alışveriş yapabilirsiniz.` };
}

export async function updateProfile(_formData: FormData): Promise<{ error?: string; success?: boolean }> {
  return { error: DEMO_MESSAGE };
}

export async function signOut() {
  redirect("/");
}
