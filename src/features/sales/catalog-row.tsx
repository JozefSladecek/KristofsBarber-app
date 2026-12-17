import { Minus, Plus, TriangleAlert } from "lucide-react";
import type { Product } from "@/generated/prisma/client";

export function CatalogRow({
    product,
    quantity,
    onAdd,
    onDecrement,
}: {
    product: Product;
    quantity: number;
    onAdd: () => void;
    onDecrement: () => void;
}) {
    const inCart = quantity > 0;

    return (
        <button
            type="button"
            onClick={onAdd}
            aria-label={inCart ? `Pridať ${product.name}, v nákupe ${quantity} ks` : `Pridať ${product.name}`}
            className={`flex min-h-12 w-full items-center gap-3 px-3 text-left hover:bg-muted active:bg-secondary ${
                inCart ? "bg-primary/10" : ""
            }`}
        >
            <span className="flex flex-1 flex-col gap-0.5 min-w-0">
                <span className="truncate">{product.name}</span>
                {product.stock === 0 && (
                    <span className="flex items-center gap-1 text-xs font-semibold text-primary">
                        <TriangleAlert className="h-3 w-3" />0 ks
                    </span>
                )}
            </span>
            <span className="shrink-0 tabular-nums">
                {product.price.toLocaleString("sk-SK", { minimumFractionDigits: 2 })} €
            </span>
            {inCart && (
                <span
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                        e.stopPropagation();
                        onDecrement();
                    }}
                    aria-label={`Ubrať ${product.name}`}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-primary text-primary hover:bg-primary/10"
                >
                    <Minus className="h-4 w-4" />
                </span>
            )}
            {inCart ? (
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary font-bold tabular-nums text-primary-foreground">
                    {quantity}
                </span>
            ) : (
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground">
                    <Plus className="h-4 w-4" />
                </span>
            )}
        </button>
    );
}
