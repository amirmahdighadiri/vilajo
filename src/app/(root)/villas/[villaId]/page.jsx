"use client";

import React, { Fragment, useState } from "react";
import {
    MapPin,
    CalendarDays,
    Check,
    Heart,
    Star,
} from "lucide-react";

import {options, dates, tabs, descriptionLines, facilities} from '../../../../data/index'
import VillaGallery from "../../../../features/villas/components/VillaGallery";

function VillaReservation() {
    const [liked, setLiked] = useState(false);

    return (
        <main className="container px-4 py-8 sm:px-5 lg:px-0">
            {/* <!-- ! -------------------- Image -------------------- ! --> */}
            <VillaGallery />
            {/* <!-- ! -------------------- Villa Information -------------------- ! --> */}
            <section className="mb-8 mt-6">

                {/* <!-- ! -------------------- Title & Rating -------------------- ! --> */}

                <div className="flex flex-wrap items-start justify-between gap-3">

                    <div>
                        <h1 className="text-xl font-bold text-primary sm:text-2xl">
                            ویلا استخردار لوکس در شمال
                        </h1>

                        <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                            <MapPin size={18} className="shrink-0 text-primary" />
                            <span>مازندران، نمک آبرود</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((n) => (
                                <Star
                                    key={n}
                                    size={16}
                                    className={
                                        n <= 4
                                            ? "fill-amber-400 text-amber-400"
                                            : "text-gray-300"
                                    }
                                />
                            ))}
                        </div>
                        <span>(۴ نظر)</span>
                    </div>

                </div>

                {/* <!-- ! -------------------- Main Facilities -------------------- ! --> */}

                <div className="mt-6 grid grid-cols-2 gap-4 border-y border-stone py-4 sm:grid-cols-3 lg:grid-cols-6">
                    {options.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.id}
                                className="flex items-center justify-center gap-2 text-sm text-gray-600"
                            >
                                <Icon size={20} className="shrink-0 text-primary" />
                                <span>{item.text}</span>
                            </div>
                        );
                    })}
                </div>

            </section>
            {/* <!-- ! -------------------- Main Content -------------------- ! --> */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                {/* <!-- ! -------------------- Date & Location -------------------- ! --> */}

                <aside className="flex flex-col gap-6 lg:col-span-1">

                    {/* <!-- ! -------------------- Date Card -------------------- ! --> */}

                    <section className="rounded-3xl border border-stone bg-surface p-5">

                        <h2 className="mb-5 text-xl font-bold text-primary">
                            تاریخ
                        </h2>

                        <div className="flex flex-col gap-4">

                            {dates.map((item) => (
                                <div key={item.id}>
                                    <p className="mb-2 text-sm font-bold text-primary">
                                        {item.label}
                                    </p>

                                    <div className="flex items-center justify-between gap-3 rounded-xl border border-stone bg-white px-4 py-3">
                                        <span dir="rtl" className="text-sm text-gray-600">
                                            {item.date}
                                        </span>

                                        <CalendarDays
                                            size={18}
                                            className="shrink-0 text-primary"
                                        />
                                    </div>
                                </div>
                            ))}

                        </div>

                        <button
                            type="button"
                            className="mt-5 w-full rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/85"
                        >
                            ثبت درخواست
                        </button>

                        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-green-700 sm:text-sm">
                            <Check size={16} className="shrink-0" />
                            امکان لغو رایگان تا 21 روز قبل وجود دارد
                        </p>

                    </section>

                    {/* <!-- ! -------------------- Map -------------------- ! --> */}

                    <section>

                        <h2 className="mb-4 text-xl font-bold text-primary">
                            موقعیت مکانی
                        </h2>

                        <div className="overflow-hidden rounded-2xl border border-stone bg-surface">

                            <iframe
                                className="h-60 w-full border-0"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d819309.5851789056!2d50.1655319518955!3d36.66420750303427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8c02ccee58de41%3A0x467240dae474ff1!2sNamakabrud%20Telecabin!5e0!3m2!1sen!2s!4v1796842665954!5m2!1sen!2s"
                                title="Google Map Location"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="strict-origin-when-cross-origin"
                            />

                            <div className="flex items-center gap-2 px-4 py-3 text-sm text-gray-500">
                                <MapPin size={16} className="shrink-0 text-primary" />
                                <span>مازندران، نمک آبرود</span>
                            </div>

                        </div>

                    </section>

                </aside>

                {/* <!-- ! -------------------- Price & Description -------------------- ! --> */}

                <section className="flex min-w-0 flex-col gap-6 lg:col-span-2">

                    {/* <!-- ! -------------------- Price Card -------------------- ! --> */}

                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-stone bg-surface p-5">

                        <p className="text-lg font-bold text-primary">
                            شبانه از 8,500,000 تومان
                        </p>

                        <div className="flex items-center gap-3">

                            <button
                                type="button"
                                onClick={() => setLiked((v) => !v)}
                                aria-label="افزودن به علاقه‌مندی‌ها"
                                aria-pressed={liked}
                                className="flex size-11 items-center justify-center rounded-xl border border-stone bg-white text-primary transition-colors hover:bg-stone/40"
                            >
                                <Heart
                                    size={20}
                                    className={liked ? "fill-red-500 text-red-500" : ""}
                                />
                            </button>

                            <button
                                type="button"
                                className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/85"
                            >
                                رزرو کنید
                            </button>

                        </div>

                    </div>
                    {/* <!-- ! -------------------- Tabs -------------------- ! --> */}

                    <div className="flex items-center justify-center gap-6 overflow-x-auto border-b border-stone text-sm font-bold text-gray-500 sm:gap-10 sm:text-base">

                        {tabs.map((tab, index) => (
                            <button
                                type="button"
                                key={tab}
                                className={`shrink-0 border-b-4 py-3 transition-colors ${
                                    index === 0
                                        ? "border-primary text-primary"
                                        : "border-transparent hover:border-primary hover:text-primary"
                                }`}
                            >
                                {tab}
                            </button>
                        ))}

                    </div>

                    {/* <!-- ! -------------------- Description & Facilities -------------------- ! --> */}

                    <div className="rounded-3xl border border-stone bg-surface p-5 sm:p-6">

                        {/* <!-- ! -------------------- Description -------------------- ! --> */}

                        <div className="text-sm leading-8 text-gray-600 sm:text-base sm:leading-10">

                            {descriptionLines.map((line, index) => (
                                <Fragment key={index}>
                                    {index > 0 && <br />}
                                    {line}
                                </Fragment>
                            ))}

                        </div>
                        {/* <!-- ! -------------------- Facilities -------------------- ! --> */}

                        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-stone pt-6 sm:grid-cols-3">

                            {facilities.map((facility) => (
                                <div
                                    key={facility}
                                    className="flex items-center gap-2 text-sm text-gray-600"
                                >
                                    <Check
                                        size={18}
                                        className="shrink-0 text-primary"
                                    />

                                    <span>{facility}</span>
                                </div>
                            ))}

                        </div>

                    </div>

                </section>

            </div>
        </main>
    );
}

export default VillaReservation;
