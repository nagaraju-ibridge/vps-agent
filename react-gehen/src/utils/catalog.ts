import productsData from '../data/products.json';
import collectionsData from '../data/collections.json';
import type { Product, Collection } from '../types/store';

export const allProducts = productsData as Product[];
export const allCollections = collectionsData as Collection[];

export function formatINR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function getProductByHandle(handle: string): Product | undefined {
  return allProducts.find((p) => p.handle === handle);
}

export function getProductsByHandles(handles: string[]): Product[] {
  const map = new Map(allProducts.map((p) => [p.handle, p]));
  return handles.map((h) => map.get(h)).filter((p): p is Product => Boolean(p));
}

export function getProductsForCollection(handle: string): Product[] {
  if (!handle || handle === 'all' || handle === 'saree') {
    return allProducts;
  }
  const direct = allProducts.filter((p) => p.collectionHandles.includes(handle));
  if (direct.length > 0) return direct;

  // Keyword fallback for unmirrored collection handles (e.g. mulmul-sarees, banarasi-saree, linen, maheshwari)
  const keywords = handle
    .replace(/-sarees?$/i, '')
    .replace(/-/g, ' ')
    .split(' ')
    .filter((w) => w.length > 2 && w !== 'under' && w !== 'collection');

  if (handle.includes('under-rs-1699')) return allProducts.filter((p) => p.price <= 1699);
  if (handle.includes('under-2500')) return allProducts.filter((p) => p.price <= 2500);
  if (handle.includes('under-4000')) return allProducts.filter((p) => p.price <= 4000);
  if (handle.includes('under-7000')) return allProducts.filter((p) => p.price <= 7000);

  if (keywords.length > 0) {
    const matched = allProducts.filter((p) => {
      const haystack = `${p.title} ${p.handle}`.toLowerCase();
      return keywords.some((kw) => haystack.includes(kw));
    });
    if (matched.length > 0) return matched;
  }

  return allProducts.slice(0, 16);
}
