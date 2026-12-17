"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Plus } from "lucide-react";
import type { Product } from "@/generated/prisma/client";
import { isLowStock, matchesSearch } from "@/entities/product";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ReorderSection } from "./reorder-section";
import { CatalogList } from "./catalog-list";

export function CatalogView({
    activeProducts,
    retiredProducts,
}: {
    activeProducts: Product[];
    retiredProducts: Product[];
}) {
    const [query, setQuery] = useState("");
    const isSearching = query.trim() !== "";

    const foundActive = activeProducts.filter((product) => matchesSearch(product, query));
    const foundRetired = retiredProducts.filter((product) => matchesSearch(product, query));
    const hasResults = foundActive.length > 0 || foundRetired.length > 0;

    return (
        <div className="flex flex-col gap-4 p-4">
            <div className="flex gap-2">
                <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Hľadať položku"
                        className="h-10 bg-card pl-9"
                    />
                </div>
                <Button nativeButton={false} render={<Link href="/sales/catalog/new" />}>
                    <Plus className="h-4 w-4" />
                    Pridať
                </Button>
            </div>
            {!isSearching && <ReorderSection products={activeProducts.filter(isLowStock)} />}
            {hasResults ? (
                <CatalogList activeProducts={foundActive} retiredProducts={foundRetired} />
            ) : (
                <p className="rounded-lg border border-border bg-card p-3 text-sm text-muted-foreground">
                    Nič sa nenašlo. Skús iný názov.
                </p>
            )}
        </div>
    );
}
