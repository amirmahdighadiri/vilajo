import React from "react";
import Link from "next/link";
import {
    Send,
} from "lucide-react";
import {footerGroups} from '../../../data/index'

function Footer() {
    return (
        <footer className="bg-primary text-white">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    {/*<!-- ! -------------------- Logo & Social Media -------------------- ! -->*/}
                    <div className="flex flex-col items-center sm:items-start">
                        <Link href="/" className="mb-5">
                            <img src="/images/logo/Logo.webp" alt="ویلاجو" className="h-16 w-auto object-contain"/>
                        </Link>
                        <p className="max-w-xs text-center text-xs leading-7 text-white/70 sm:text-right">
                            ویلاجو، همراه شما برای تجربه اقامتی متفاوت و خاطره‌انگیز.
                        </p>
                        <div className="mt-6 flex items-center gap-4">
                            <a href="#instagram" aria-label="Instagram" className="flex size-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="3" width="18" height="18" rx="5" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                                </svg>
                            </a>
                            <a href="#telegram" aria-label="Telegram" className="flex size-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="m22 2-7 20-4-9-9-4Z" />
                                    <path d="M22 2 11 13" />
                                </svg>
                            </a>
                            <a href="#linkedin" aria-label="LinkedIn" className="flex size-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.72V1.72C24 .77 23.19 0 22.21 0Z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                    {/*<!-- ! -------------------- Footer Links -------------------- ! -->*/}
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
                    {/*<!-- ! -------------------- Newsletter -------------------- ! -->*/}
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
                {/*<!-- ! -------------------- Copyright -------------------- ! -->*/}
                <div className="mt-12 border-t border-white/15 pt-6 text-center">

                    <p className="text-xs text-white/60">
                        تمامی حقوق این وب‌سایت متعلق به ویلاجو است.
                    </p>

                </div>
            </div>
        </footer>
    );
}

export default Footer;
