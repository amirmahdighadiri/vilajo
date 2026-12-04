import {Gem, Headset, ShieldCheck, Star} from "lucide-react";

const menuItems = [
    { id: 1, title: "خانه", link: "/" },
    { id: 2, title: "مقصد", link: "/destinations" },
    { id: 3, title: "ویلاها", link: "/villas" },
    { id: 4, title: "هتل ها", link: "/hotels" },
    { id: 5, title: "تجربه ها", link: "/experiences" },
    { id: 6, title: "درباره ما", link: "/about-us" },
    { id: 7, title: "تماس با ما", link: "/contact" },
]

const villas = [
    {
        id: 1,
        image: "/images/city/Shomal.webp",
        title: "ویلا مدرن در رامسر",
        city: "رامسر",
        features: "۲ اتاق خواب، استخر، پارکینگ",
        price: "۲,۸۰۰,۰۰۰",
    },
    {
        id: 2,
        image: "/images/city/Shomal.webp",
        title: "ویلا مدرن در رامسر",
        city: "رامسر",
        features: "۲ اتاق خواب، استخر، پارکینگ",
        price: "۲,۸۰۰,۰۰۰",
    },
    {
        id: 3,
        image: "/images/city/Shomal.webp",
        title: "ویلا مدرن در رامسر",
        city: "رامسر",
        features: "۲ اتاق خواب، استخر، پارکینگ",
        price: "۲,۸۰۰,۰۰۰",
    },
    {
        id: 4,
        image: "/images/city/Shomal.webp",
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

const destinations = [
    {
        id: 1,
        name: "شمال",
        image: "/images/city/Shomal.webp",
        count: "160",
    },
    {
        id: 2,
        name: "کردستان",
        image: "/images/city/kordestan.webp",
        count: "160",
    },
    {
        id: 3,
        name: "اصفهان",
        image: "/images/city/Esfahan.webp",
        count: "160",
    },
    {
        id: 4,
        name: "کیش",
        image: "/images/city/Kish.webp",
        count: "160",
    },
];

export {menuItems,villas,reasons,comments,footerGroups,destinations}