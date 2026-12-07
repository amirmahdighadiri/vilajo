import React from "react";
import Link from "next/link";
import { Heart, MapPin, Star, Users, BedDouble, Waves } from "lucide-react";

function VillaListCard({ title, image, city, rate, reviews, guests, rooms, amenity, price }) {
    return (
        <article className="group overflow-hidden rounded-3xl border border-stone bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            {/* <!-- ! -------------------- Image -------------------- ! --> */}
            <div className="relative h-48 overflow-hidden sm:h-52">
                <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <button
                    type="button"
                    aria-label="افزودن به علاقه‌مندی‌ها"
                    className="absolute left-3 top-3 flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-primary shadow-sm transition-all hover:bg-primary hover:text-white"
                >
                    <Heart size={19} />
                </button>
            </div>

            {/* <!-- ! -------------------- Content -------------------- ! --> */}
            <div className="p-4">
                {/* <!-- ! -------------------- Rating -------------------- ! --> */}
                <div className="mb-2 flex items-center gap-1 text-xs text-gray-500">
                    <Star size={15} className="fill-accent text-accent" aria-hidden="true" />
                    <span className="font-bold text-primary">{rate}</span>
                    <span>({reviews} نظر)</span>
                </div>

                <h3 className="mb-3 text-base font-bold text-primary">{title}</h3>

                <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={17} className="shrink-0 text-primary" aria-hidden="true" />
                    <span>{city}</span>
                </div>

                {/* <!-- ! -------------------- Details -------------------- ! --> */}
                <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1.5">
                        <Waves size={15} className="text-primary" aria-hidden="true" />
                        {amenity}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Users size={15} className="text-primary" aria-hidden="true" />
                        {guests} نفر
                    </span>
                    <span className="flex items-center gap-1.5">
                        <BedDouble size={15} className="text-primary" aria-hidden="true" />
                        {rooms} اتاق
                    </span>
                </div>

                {/* <!-- ! -------------------- Price & Button -------------------- ! --> */}
                <div className="border-t border-stone pt-4">
                    <p className="mb-3 text-xs text-gray-500">
                        شبانه از{" "}
                        <span className="text-base font-bold text-primary">{price}</span>{" "}
                        تومان
                    </p>

                    <Link
                        href="/villas"
                        className="block w-full rounded-xl bg-primary py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-primary/85"
                    >
                        مشاهده جزئیات
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default VillaListCard;