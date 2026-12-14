import React from "react";
import {appFeatures , features} from "../../../data/index"


export default function DownloadAppPage() {
    return (
        <>
            {/* <!-- ! -------------------- App Introduction -------------------- ! --> */}
            <section className="bg-background container mx-auto px-4 py-8 text-primary">
                <div className="relative overflow-hidden rounded-3xl">
                    <img
                        src="/images/banner/villajo-phone.jpeg"
                        alt="ویلا با استخر رو به دریا در غروب"
                        className="absolute inset-0 h-full w-full object-cover object-[30%_center] lg:object-center"
                    />

                    <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8 lg:py-10">
                        <div className="text-right lg:text-center">
                            <h1 className="text-3xl leading-normal font-bold lg:text-5xl">
                                همیشه و همه جا،
                                با ویلاجو
                            </h1>
                            <p className="mt-3 text-sm lg:text-lg">
                                رزرو اقامتگاه در سریع‌ترین زمان، با اپلیکیشن ویلاجو
                            </p>
                        </div>

                        <div className="flex flex-col lg:items-center items-start gap-8 lg:flex-row lg:justify-between">
                            {/* <!-- ! -------------------- App Features -------------------- ! --> */}
                            <div className="flex flex-col gap-3.5 lg:order-1">
                                {features.map(({ icon: Icon, title, description }) => (
                                    <div
                                        key={title}
                                        className="inline-flex items-center gap-3.5 w-auto rounded-2xl border border-stone bg-surface/90 px-4 py-3.5"
                                    >
                                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/30">
                                            <Icon size={22} aria-hidden="true" />
                                        </div>

                                        <div>
                                            <h2 className="text-[15px] font-bold">{title}</h2>
                                            <p className="text-xs leading-5 text-gray-600">
                                                {description}
                                            </p>
                                        </div>
                                    </div>
                                ))}

                                {/* <!-- ! -------------------- App Download Links -------------------- ! --> */}
                                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                                    <div className="mt-5 flex flex-wrap items-center gap-3">
                                        <a
                                            href="www.apple.com/app-store.com"
                                            aria-label="App Store"
                                            className="transition-transform hover:scale-105"
                                        >
                                            <img
                                                src="/images/app-stores/app-store.webp"
                                                alt="App Store"
                                                className="h-10 w-auto object-contain sm:h-12"
                                            />
                                        </a>

                                        <a
                                            href="www.apple.com/app-store"
                                            aria-label="Google Play"
                                            className="transition-transform hover:scale-105"
                                        >
                                            <img
                                                src="/images/app-stores/google-play.webp"
                                                alt="Google Play"
                                                className="h-10 w-auto object-contain sm:h-12"
                                            />
                                        </a>
                                    </div>
                                </div>

                                {/* <!-- ! -------------------- QR Code -------------------- ! --> */}
                                <div className="hidden size-19 items-center justify-center rounded-xl border-2 border-dashed border-primary bg-surface text-xs lg:flex">
                                    QR
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!-- ! -------------------- App Benefits -------------------- ! --> */}
            <section className="container pb-16 md:pb-24">
                <div className="mx-auto mb-10 max-w-2xl space-y-4 text-center">
                    <h2 className="text-2xl font-bold text-primary md:text-3xl">
                        چرا اپلیکیشن ویلاجو؟
                    </h2>

                    <p className="leading-8 text-gray-500">
                        با ویلاجو تجربه‌ای راحت‌تر و سریع‌تر از پیدا کردن و رزرو
                        اقامتگاه داشته باش.
                    </p>
                </div>

                {/* <!-- ! -------------------- App Benefits Cards -------------------- ! --> */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {appFeatures.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="rounded-2xl border border-stone bg-surface p-6 text-center transition-shadow hover:shadow-[0_0_10px_var(--color-stone)]"
                            >
                                <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                    <Icon size={26} />
                                </div>

                                <h3 className="mb-3 font-bold text-primary">
                                    {feature.title}
                                </h3>

                                <p className="text-sm leading-7 text-gray-500">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>
        </>
    );
}
