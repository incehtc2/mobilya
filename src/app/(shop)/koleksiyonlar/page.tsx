import { Suspense } from "react";
import { getCategories, getProducts } from "@/lib/catalog";
import { FilterSidebar } from "@/components/catalog/filter-sidebar";
import { ProductGrid } from "@/components/catalog/product-grid";
import { Skeleton } from "@/components/ui/skeleton";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Koleksiyonlar" };

interface SearchParams {
  kategori?: string;
  min_fiyat?: string;
  max_fiyat?: string;
  siralama?: string;
}

function Products({ searchParams }: { searchParams: SearchParams }) {
  return <ProductGrid products={getProducts(searchParams)} />;
}

export default async function KoleksiyonlarPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const categories = getCategories();

  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-4">Koleksiyonlar</p>
          <h1 className="font-display text-[clamp(2.5rem,5vw,5rem)] font-light text-obsidian">
            Tüm Ürünler
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <FilterSidebar categories={categories} />

          <div className="flex-1">
            <Suspense
              fallback={
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="space-y-4">
                      <Skeleton className="aspect-[3/4] w-full" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  ))}
                </div>
              }
            >
              <Products searchParams={sp} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
