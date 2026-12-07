import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const pages = [1, 2, 3, 4];

function VillasPagination() {
    const base =
        "flex size-9 cursor-pointer items-center justify-center rounded-xl border text-sm transition-colors";

    return (
        <nav aria-label="صفحه‌بندی" className="mt-8 flex items-center justify-center gap-2">
            <button type="button" aria-label="صفحه قبل" className={`${base} border-stone bg-surface text-primary hover:bg-background`}>
                <ChevronRight size={18} />
            </button>

            {pages.map((page) => (
                <button
                    key={page}
                    type="button"
                    aria-current={page === 1 ? "page" : undefined}
                    className={`${base} ${
                        page === 1
                            ? "border-primary bg-primary text-white"
                            : "border-stone bg-surface text-primary hover:bg-background"
                    }`}
                >
                    {page.toLocaleString("fa-IR")}
                </button>
            ))}

            <button type="button" aria-label="صفحه بعد" className={`${base} border-stone bg-surface text-primary hover:bg-background`}>
                <ChevronLeft size={18} />
            </button>
        </nav>
    );
}

export default VillasPagination;