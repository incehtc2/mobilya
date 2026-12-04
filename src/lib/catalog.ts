import { SEED_CATEGORIES, SEED_PRODUCTS } from "@/data/catalog";
import type { Category, Product } from "@/types";

/** Kategori bilgisi eklenmiş ürün listesi (harici veritabanı yok). */
function withCategory(p: Product): Product {
  return { ...p, categories: SEED_CATEGORIES.find((c) => c.id === p.category_id) ?? null };
}

export function getCategories(): Category[] {
  return [...SEED_CATEGORIES].sort((a, b) => a.name.localeCompare(b.name, "tr"));
}

export function getAllProducts(): Product[] {
  return SEED_PRODUCTS.map(withCategory);
}

export interface ProductQuery {
  kategori?: string;
  min_fiyat?: string;
  max_fiyat?: string;
  siralama?: string;
}

const effectivePrice = (p: Product) => p.discount_price ?? p.price;
const byNewest = (a: Product, b: Product) => b.created_at.localeCompare(a.created_at);

export function getProducts(q: ProductQuery = {}): Product[] {
  let list = getAllProducts().filter((p) => p.stock > 0);

  if (q.kategori) list = list.filter((p) => p.categories?.slug === q.kategori);
  if (q.min_fiyat) list = list.filter((p) => effectivePrice(p) >= Number(q.min_fiyat));
  if (q.max_fiyat) list = list.filter((p) => effectivePrice(p) <= Number(q.max_fiyat));

  switch (q.siralama) {
    case "price_asc": return list.sort((a, b) => effectivePrice(a) - effectivePrice(b));
    case "price_desc": return list.sort((a, b) => effectivePrice(b) - effectivePrice(a));
    case "newest": return list.sort(byNewest);
    default: return list.sort((a, b) => Number(b.featured) - Number(a.featured) || byNewest(a, b));
  }
}

export function getProductBySlug(slug: string): Product | null {
  return getAllProducts().find((p) => p.slug === slug) ?? null;
}

export function getProductById(id: string): Product | null {
  return getAllProducts().find((p) => p.id === id) ?? null;
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return getAllProducts()
    .filter((p) => p.category_id === product.category_id && p.id !== product.id)
    .slice(0, limit);
}

export function getDiscountedProducts(limit?: number): Product[] {
  const list = getAllProducts()
    .filter((p) => p.discount_price != null && p.stock > 0)
    .sort(byNewest);
  return limit ? list.slice(0, limit) : list;
}

export const DEMO_MESSAGE = "Bu bir demo sitedir; bu işlem devre dışı.";
