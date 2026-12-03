import React from 'react';
import {Heart, MapPin} from "lucide-react";
import Link from "next/link";

function VillaCard({title , image , city , features , price}) {
    return (
        <article className="group overflow-hidden rounded-3xl border border-stone bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
            {/*<!-- ! -------------------- Image -------------------- ! -->*/}
            <div className="relative h-48 overflow-hidden sm:h-52">

                <img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"/>

                <button type="button" aria-label="افزودن به علاقه‌مندی‌ها" className="absolute left-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-primary shadow-sm hover:bg-primary hover:text-white transition-all cursor-pointer">
                    <Heart size={19}/>
                </button>

            </div>

            {/*<!-- ! -------------------- Content -------------------- ! -->*/}
            <div className="p-4">

                <h3 className="mb-3 text-base font-bold text-primary">
                    {title}
                </h3>

                <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={17} className="shrink-0 text-primary"/>
                    <span>{city}</span>
                </div>

                <p className="mb-4 text-xs leading-6 text-gray-500 sm:text-sm">
                    {features}
                </p>

                <div className="flex items-center justify-between gap-2 border-t border-stone pt-4">

                    <div>
                                    <span className="text-sm font-bold text-primary">
                                        {price}
                                    </span>
                        <span className="mr-1 text-xs text-gray-500">
                                        تومان / شب
                                    </span>
                    </div>

                    <Link
                        href="/villas"
                        className="rounded-xl bg-primary px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-primary/85"
                    >
                        رزرو کنید
                    </Link>

                </div>

            </div>

        </article>
    );
}

export default VillaCard;