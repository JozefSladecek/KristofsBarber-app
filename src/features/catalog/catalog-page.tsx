import { getProducts, getRetiredProducts } from "@/entities/product/server";
import { CatalogView } from "./catalog-view";

export async function CatalogPage() {
    const [activeProducts, retiredProducts] = await Promise.all([getProducts(), getRetiredProducts()]);

    return <CatalogView activeProducts={activeProducts} retiredProducts={retiredProducts} />;
}
