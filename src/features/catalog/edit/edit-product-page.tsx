import { notFound } from "next/navigation";
import { getProductById } from "@/entities/product/server";
import { ProductForm } from "./product-form";

export async function EditProductPage({ id }: { id: string }) {
    const product = await getProductById(id);

    if (!product) {
        notFound();
    }

    return (
        <div className="flex h-full min-h-0 flex-1 flex-col">
            <ProductForm product={product} />
        </div>
    );
}
