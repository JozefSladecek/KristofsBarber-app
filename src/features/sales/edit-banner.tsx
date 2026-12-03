"use client";

import { useRouter } from "next/navigation";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EditBanner({ ownerName }: { ownerName?: string }) {
    const router = useRouter();

    return (
        <div className="flex items-center justify-between rounded-lg border border-primary bg-secondary px-4 py-3">
            <span className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Pencil className="h-4 w-4" />
                {ownerName ? `Upravuješ nákup: ${ownerName}` : "Upravuješ existujúci nákup"}
            </span>
            <Button
                variant="outline"
                size="sm"
                onClick={() => router.back()}
                className="border-primary text-primary"
            >
                Zrušiť
            </Button>
        </div>
    );
}
