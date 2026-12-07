import React from "react";
import { MapPin, CalendarDays, UsersRound, Search } from "lucide-react";

const fields = [
    { id: 1, label: "مقصد", placeholder: "انتخاب مقصد", icon: MapPin },
    { id: 2, label: "تاریخ ورود", placeholder: "انتخاب تاریخ", icon: CalendarDays },
    { id: 3, label: "تاریخ خروج", placeholder: "انتخاب تاریخ", icon: CalendarDays },
    { id: 4, label: "تعداد مهمانان", placeholder: "۲ نفر، ۱ اتاق", icon: UsersRound },
];

function VillasSearchBar() {
    return (
        <div className="mt-5 flex flex-col overflow-hidden rounded-3xl border border-stone bg-surface shadow-[0_0_10px_var(--color-stone)] lg:flex-row lg:items-center">
            {/* <!-- ! -------------------- Search Fields -------------------- ! --> */}
            <div className="grid flex-1 grid-cols-1 gap-px bg-stone sm:grid-cols-2 lg:grid-cols-4">
                {fields.map(({ id, label, placeholder, icon: Icon }) => (
                    <div key={id} className="flex items-center gap-3 bg-surface px-5 py-4">
                        <Icon className="w-6 shrink-0 text-primary" aria-hidden="true" />
                        <div className="min-w-0 text-sm">
                            <p className="font-semibold text-primary">{label}</p>
                            <p className="truncate text-gray-500">{placeholder}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* <!-- ! -------------------- Search Button -------------------- ! --> */}
            <div className="p-4 lg:px-5">
                <button
                    type="button"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-primary px-8 py-3 text-white transition-colors hover:bg-primary/90 lg:w-auto"
                >
                    <Search className="w-5" aria-hidden="true" />
                    <span>جستجو</span>
                </button>
            </div>
        </div>
    );
}

export default VillasSearchBar;