import React from "react";
import Breadcrumb from "../../../components/lsyout/Breadcrumb/Breadcrumb";
import { aboutFeatures } from "../../../data/index";

export const metadata = {
    title: "درباره ویلاجو",
};

function Page() {
    return (
        <div className="relative min-h-0 w-full">
            <div className="container px-4 sm:px-5 lg:px-0">
                {/* <!-- ! -------------------- Breadcrumb -------------------- ! --> */}
                <div className="pt-5 text-xs sm:pt-8 sm:text-sm lg:pt-10">
                    <Breadcrumb path={["about-us"]} />
                </div>

                {/* <!-- ! -------------------- About Intro -------------------- ! --> */}
                <section className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
                    <div>
                        <h1 className="text-xl font-bold text-primary sm:text-2xl md:text-3xl">
                            درباره ویلاجو
                        </h1>

                        <p className="mt-5 text-sm leading-8 text-gray-600 sm:text-base sm:leading-9">
                            ویلاجو یک پلتفرم آنلاین برای رزرو ویلا، سوئیت، کلبه و اقامتگاه‌های
                            متنوع در سراسر ایران است. ما باور داریم هر سفر می‌تواند یک خاطره
                            ماندگار باشد؛ به شرط آنکه محل اقامت درست انتخاب شود.
                        </p>

                        <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base sm:leading-9">
                            با ویلاجو می‌توانید اقامتگاه‌های تأییدشده را با تصاویر واقعی و
                            قیمت شفاف ببینید، با میزبان‌ها ارتباط بگیرید و در چند کلیک رزرو
                            خود را نهایی کنید. تیم پشتیبانی ما هم در تمام مراحل سفر کنار شماست.
                        </p>
                    </div>

                    {/* <!-- ! -------------------- Illustration -------------------- ! --> */}
                    <div className="flex justify-center lg:justify-end">
                        <img
                            className="w-full max-w-sm opacity-70 sm:max-w-md"
                            src="/images/banner/Design_pic.webp"
                            alt="لحظه‌های خوب، در بهترین مکان‌ها"
                        />
                    </div>
                </section>

                {/* <!-- ! -------------------- Features -------------------- ! --> */}
                <section className="mt-10 sm:mt-14">
                    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-stone bg-stone sm:grid-cols-2 lg:grid-cols-4">
                        {aboutFeatures.map(({ id, title, icon: Icon }) => (
                            <div key={id} className="flex flex-col items-center justify-center bg-surface px-4 py-8 text-center">
                                <div className="flex size-14 items-center justify-center rounded-2xl bg-background text-primary">
                                    <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                                </div>
                                <h3 className="mt-3 text-sm font-bold text-primary sm:text-base">
                                    {title}
                                </h3>
                            </div>
                        ))}
                    </div>
                </section>

                {/* <!-- ! -------------------- Bottom Banner -------------------- ! --> */}
                <section className="mb-10 mt-10 sm:mb-14 sm:mt-14">
                    <div className="relative h-56 overflow-hidden rounded-3xl shadow-[0_0_10px_var(--color-stone)] sm:h-72 md:h-80">
                        <img
                            className="absolute inset-0 h-full w-full object-cover"
                            src="/images/city/Kish.webp"
                            alt="سفر و تجربه‌های خاص با ویلاجو"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />

                        <p className="absolute bottom-5 right-5 max-w-md text-sm font-bold leading-7 text-white sm:bottom-8 sm:right-8 sm:text-xl sm:leading-9">
                            هر سفر، یک داستان است؛ ویلاجو کمک می‌کند بهترین فصلش را در
                            بهترین مکان بنویسید.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Page;