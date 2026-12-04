import Link from "next/link";
import { Plus } from "lucide-react";
import { getAllProducts } from "@/lib/catalog";
import { ProductTable } from "@/components/admin/product-table";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Ürünler" };

export default function AdminUrunlerPage() {
  const products = getAllProducts().map((p) => ({
    ...p,
    categories: p.categories ? { name: p.categories.name } : null,
  }));

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-light text-obsidian">Ürünler</h1>
        <Link
          href="/admin/urunler/yeni"
          className="flex items-center gap-2 bg-obsidian text-cream px-5 py-3 font-body text-xs tracking-widest uppercase hover:bg-charcoal transition-colors"
        >
          <Plus size={14} />
          Yeni Ürün
        </Link>
      </div>

      <p className="mb-6 font-body text-xs text-mist">
        Demo modu: ürünler <code>src/data/catalog.ts</code> dosyasından okunur, panelden yapılan değişiklikler kaydedilmez.
      </p>

      <ProductTable products={products} />
    </div>
  );
}
