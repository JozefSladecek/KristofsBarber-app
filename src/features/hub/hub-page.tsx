import { format } from "date-fns";
import { sk } from "date-fns/locale";
import { ModuleCard } from "./module-card";

export function HubPage() {
    const today = format(new Date(), "EEEE, dd.MM.yyyy", { locale: sk });

    return (
        <div className="flex flex-col gap-4 p-4">
            <span className="text-muted-foreground">{today}</span>
            <div className="flex flex-col gap-3">
                <ModuleCard href="/entry" name="Tržby" />
                <ModuleCard href="/sales" name="Predaj" />
            </div>
        </div>
    );
}
