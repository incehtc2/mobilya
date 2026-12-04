import { getCategories } from "@/lib/catalog";
import { ProductForm } from "@/components/admin/product-form";
import { createProduct } from "../actions";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Yeni Ürün" };

export default function YeniUrunPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-light text-obsidian mb-8">Yeni Ürün</h1>
      <ProductForm categories={getCategories()} action={createProduct} />
    </div>
  );
}
