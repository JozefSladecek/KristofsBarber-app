"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HomeButton() {
    const pathname = usePathname();

    if (pathname === "/") {
        return null;
    }

    return (
        <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href="/" aria-label="Späť na rozcestník" />}
            className="gap-0 px-1.5 text-muted-foreground"
        >
            <ChevronLeft className="h-4 w-4" />
            <LayoutGrid className="h-4 w-4" />
        </Button>
    );
}
