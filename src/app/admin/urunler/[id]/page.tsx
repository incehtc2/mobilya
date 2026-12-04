import { notFound } from "next/navigation";
import { getCategories, getProductById } from "@/lib/catalog";
import { ProductForm } from "@/components/admin/product-form";
import { updateProduct } from "../actions";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Ürünü Düzenle" };

export default async function EditUrunPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl font-light text-obsidian mb-8">Ürünü Düzenle</h1>
      <ProductForm categories={getCategories()} action={updateProduct} product={product} />
    </div>
  );
}
