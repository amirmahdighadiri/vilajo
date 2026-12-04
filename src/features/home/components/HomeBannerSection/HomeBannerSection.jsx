import React from 'react';

function HomeBannerSection(props) {
    return (
        <section className="container mx-auto px-4 py-8">

            <div className="relative min-h-60 overflow-hidden rounded-3xl bg-background sm:min-h-64">

                <img src="/images/banner/app.webp" alt="اپلیکیشن ویلاجو" className="absolute inset-0 h-full w-full object-cover"/>

                <div className="absolute inset-0 bg-linear-to-l from-white/95 via-white/75 to-transparent"/>

                <div className="relative z-10 flex min-h-60 flex-col justify-center px-5 py-8 sm:min-h-64 sm:px-10 lg:px-14">

                    <div className="max-w-md">

                        <h2 className="text-lg font-bold text-primary sm:text-2xl lg:text-3xl">
                            ویلاجو، همیشه همراه شما
                        </h2>

                        <p className="mt-3 text-xs leading-7 text-gray-600 sm:text-sm">
                            اپلیکیشن ویلاجو را دانلود کنید و اقامتگاه دلخواهتان را به آسانی رزرو کنید.
                        </p>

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

                </div>

            </div>

        </section>
    );
}

export default HomeBannerSection;