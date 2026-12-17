import type { Product } from "@/generated/prisma/client";

export function isLowStock(product: Product) {
    return product.active && product.stock <= product.lowStockThreshold;
}

// lowercase + strip diacritics so "pomada" finds "Pomáda"
function normalize(text: string) {
    return text
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase();
}

export function matchesSearch(product: Product, query: string) {
    const needle = normalize(query.trim());
    if (needle === "") return true;
    return normalize(product.name).includes(needle);
}
