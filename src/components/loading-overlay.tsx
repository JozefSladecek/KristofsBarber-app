import Image from "next/image";
import logo from "@/app/icon.png";

export function LoadingOverlay() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-xs animate-[loading-in_300ms_ease-out_300ms_both]">
            <Image
                src={logo}
                alt="Načítavanie"
                width={192}
                height={192}
                priority
                className="h-40 w-40 animate-pulse object-contain md:h-48 md:w-48"
            />
        </div>
    );
}
