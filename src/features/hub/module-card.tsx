import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function ModuleCard({ href, name }: { href: string; name: string }) {
    return (
        <Link
            href={href}
            className="flex min-h-22 items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
        >
            <span className="flex-1 text-xl font-bold">{name}</span>
            <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" />
        </Link>
    );
}
