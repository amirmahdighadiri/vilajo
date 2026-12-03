
import React from "react";
import Link from "next/link";
import {
    ArrowLeft,
    MapPin,
    Heart,
    Gem,
    ShieldCheck,
    Headset,
    Star,
    Send,
} from "lucide-react";

// ==================== Data ====================

const villas = [
    {
        id: 1,
        image: "/images/city/Villa-Ramsar1.webp",
        title: "ویلا مدرن در رامسر",
        city: "رامسر",
        features: "۲ اتاق خواب، استخر، پارکینگ",
        price: "۲,۸۰۰,۰۰۰",
    },
    {
        id: 2,
        image: "/images/city/Villa-Ramsar1.webp",
        title: "ویلا مدرن در رامسر",
        city: "رامسر",
        features: "۲ اتاق خواب، استخر، پارکینگ",
        price: "۲,۸۰۰,۰۰۰",
    },
    {
        id: 3,
        image: "/images/city/Villa-Ramsar1.webp",
        title: "ویلا مدرن در رامسر",
        city: "رامسر",
        features: "۲ اتاق خواب، استخر، پارکینگ",
        price: "۲,۸۰۰,۰۰۰",
    },
    {
        id: 4,
        image: "/images/city/Villa-Ramsar1.webp",
        title: "ویلا مدرن در رامسر",
        city: "رامسر",
        features: "۲ اتاق خواب، استخر، پارکینگ",
        price: "۲,۸۰۰,۰۰۰",
    },
];

const reasons = [
    {
        id: 1,
        title: "اقامتگاه‌های متنوع",
        description: "از ویلاهای لوکس تا اقامتگاه‌های اقتصادی",
        icon: Gem,
    },
    {
        id: 2,
        title: "رزرو آسان",
        description: "چند کلیک تا اقامتگاه دلخواه",
        icon: ShieldCheck,
    },
    {
        id: 3,
        title: "پشتیبانی ۲۴ ساعته",
        description: "همیشه در کنار شما",
        icon: Headset,
    },
    {
        id: 4,
        title: "تجربه‌های منحصر به فرد",
        description: "سفر، آرامش و لذت",
        icon: Star,
    },
];

const comments = [
    {
        id: 1,
        name: "سارا محمدی",
        text: "بهترین تجربه سفر ما در شمال بود. ویلا تمیز و اقامتگاه عالی بود.",
        date: "۱۴۰۳ / ۰۲ / ۰۸",
    },
    {
        id: 2,
        name: "مریم احمدی",
        text: "بهترین تجربه سفر ما در شمال بود. حتماً دوباره از ویلاجو استفاده می‌کنم.",
        date: "۱۴۰۳ / ۰۵ / ۰۸",
    },
    {
        id: 3,
        name: "علی رضایی",
        text: "تجربه بسیار خوبی داشتیم. پشتیبانی عالی و اقامتگاه دقیقاً مطابق تصاویر بود.",
        date: "۱۴۰۳ / ۰۸ / ۱۰",
    },
];

const footerGroups = [
    {
        id: 1,
        title: "دسترسی سریع",
        links: [
            { title: "خانه", href: "/" },
            { title: "ویلاها", href: "/villas" },
            { title: "مقاصد", href: "/destinations" },
        ],
    },
    {
        id: 2,
        title: "پشتیبانی",
        links: [
            { title: "سوالات متداول", href: "#faq" },
            { title: "قوانین و مقررات", href: "#rules" },
            { title: "تماس با ما", href: "/contact" },
        ],
    },
];


// ==================== Why Vilajo ====================

function WhyVilajo() {
    return (
        <section className="container mx-auto px-4 py-8">

            <h2 className="mb-6 text-xl font-bold text-primary sm:text-2xl">
                چرا ویلاجو؟
            </h2>

            <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-stone bg-surface sm:grid-cols-2 lg:grid-cols-4">

                {reasons.map((reason, index) => {
                    const Icon = reason.icon;

                    return (
                        <div
                            key={reason.id}
                            className={`flex flex-col items-center justify-center px-4 py-8 text-center ${
                                index !== 0
                                    ? "border-t border-stone sm:border-t-0 sm:border-r"
                                    : ""
                            } ${
                                index % 2 !== 0
                                    ? "lg:border-r"
                                    : ""
                            }`}
                        >

                            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-background text-primary">
                                <Icon size={28} strokeWidth={1.8} />
                            </div>

                            <h3 className="mb-2 text-sm font-bold text-primary">
                                {reason.title}
                            </h3>

                            <p className="text-xs leading-6 text-gray-500">
                                {reason.description}
                            </p>

                        </div>
                    );
                })}

            </div>

        </section>
    );
}

// ==================== Traveler Comments ====================

function TravelerComments() {
    return (
        <section className="container mx-auto px-4 py-12">

            <h2 className="mb-6 text-xl font-bold text-primary sm:text-2xl">
                نظرات مسافران
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                {comments.map((comment) => (
                    <article
                        key={comment.id}
                        className="rounded-3xl border border-stone bg-surface p-5 shadow-sm transition-shadow hover:shadow-md"
                    >

                        {/* User */}
                        <div className="mb-5 flex items-center gap-3">

                            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background font-bold text-primary">
                                {comment.name.charAt(0)}
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-primary">
                                    {comment.name}
                                </h3>

                                <span className="mt-1 block text-xs text-gray-400">
                                    مسافر ویلاجو
                                </span>
                            </div>

                        </div>

                        {/* Comment */}
                        <p className="min-h-16 text-sm leading-7 text-gray-600">
                            {comment.text}
                        </p>

                        {/* Date */}
                        <div className="mt-5 border-t border-stone pt-4 text-left text-xs text-gray-400">
                            {comment.date}
                        </div>

                    </article>
                ))}

            </div>

        </section>
    );
}

// ==================== Application Banner ====================

function AppBanner() {
    return (
        <section className="container mx-auto px-4 py-8">

            <div className="relative min-h-60 overflow-hidden rounded-3xl bg-background sm:min-h-64">

                <img
                    src="/images/banner/app.webp"
                    alt="اپلیکیشن ویلاجو"
                    className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-l from-white/95 via-white/75 to-transparent" />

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
                                href="#app-store"
                                aria-label="App Store"
                                className="transition-transform hover:scale-105"
                            >
                                <img
                                    src="/images/logo/app%20store.webp"
                                    alt="App Store"
                                    className="h-10 w-auto object-contain sm:h-12"
                                />
                            </a>

                            <a
                                href="#google-play"
                                aria-label="Google Play"
                                className="transition-transform hover:scale-105"
                            >
                                <img
                                    src="/images/logo/google%20play.webp"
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

// ==================== Footer ====================

function SiteFooter() {
    return (
        <footer className="bg-primary text-white">

            <div className="container mx-auto px-4 py-12">

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Logo & Social Media */}
                    <div className="flex flex-col items-center sm:items-start">

                        <Link href="/" className="mb-5">
                            <img
                                src="/images/logo/Logo.webp"
                                alt="ویلاجو"
                                className="h-16 w-auto object-contain"
                            />
                        </Link>

                        <p className="max-w-xs text-center text-xs leading-7 text-white/70 sm:text-right">
                            ویلاجو، همراه شما برای تجربه اقامتی متفاوت و خاطره‌انگیز.
                        </p>

                        <div className="mt-6 flex items-center gap-4">

                            <a
                                href="#instagram"
                                aria-label="Instagram"
                                className="flex size-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20"
                            >
                                {/*<Instagram size={20} />*/}
                            </a>

                            <a
                                href="#telegram"
                                aria-label="Telegram"
                                className="flex size-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20"
                            >
                                <Send size={20} />
                            </a>

                            <a
                                href="#linkedin"
                                aria-label="LinkedIn"
                                className="flex size-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20"
                            >
                                {/*<Linkedin size={20} />*/}
                            </a>

                        </div>

                    </div>

                    {/* Footer Links */}
                    {footerGroups.map((group) => (
                        <div key={group.id}>

                            <h3 className="mb-6 text-base font-bold">
                                {group.title}
                            </h3>

                            <ul className="space-y-4">

                                {group.links.map((link) => (
                                    <li key={link.title}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/70 transition-colors hover:text-white"
                                        >
                                            {link.title}
                                        </Link>
                                    </li>
                                ))}

                            </ul>

                        </div>
                    ))}

                    {/* Newsletter */}
                    <div>

                        <h3 className="mb-6 text-base font-bold">
                            عضویت در خبرنامه
                        </h3>

                        <p className="mb-4 text-sm leading-7 text-white/70">
                            برای اطلاع از آخرین پیشنهادها و تخفیف‌ها ایمیل خود را وارد کنید.
                        </p>

                        <form className="flex items-center gap-2 rounded-xl bg-white p-1.5">

                            <input
                                type="email"
                                placeholder="ایمیل خود را وارد کنید"
                                aria-label="ایمیل"
                                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-primary outline-none placeholder:text-gray-400"
                            />

                            <button
                                type="button"
                                className="shrink-0 rounded-lg bg-primary px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-primary/85"
                            >
                                ارسال
                            </button>

                        </form>

                    </div>

                </div>

                {/* Copyright */}
                <div className="mt-12 border-t border-white/15 pt-6 text-center">

                    <p className="text-xs text-white/60">
                        تمامی حقوق این وب‌سایت متعلق به ویلاجو است.
                    </p>

                </div>

            </div>

        </footer>
    );
}

// ==================== Main Component ====================

function Footer() {
    return (
        <>
            <WhyVilajo />
            <TravelerComments />
            <AppBanner />
            <SiteFooter />
        </>
    );
}

export default Footer;
