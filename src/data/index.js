import {Gem, Headset, ShieldCheck, Star,BedDouble, Waves, Bath, CarFront,} from "lucide-react";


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

const aboutFeatures = [
    { id: 1, title: "اعتماد", icon: ShieldCheck },
    { id: 2, title: "تجربه خاص", icon: Star },
    { id: 3, title: "پشتیبانی خاص", icon: Headset },
    { id: 4, title: "تنوع", icon: Gem },
];

const villaList = [
    { id: 1, title: "ویلا استخردار لوکس در شمال", image: "/images/city/Shomal.webp", city: "مازندران، نشتارود", rate: "۴.۶", reviews: "۱۲", guests: "۸", rooms: "۳", amenity: "استخر", price: "۴,۵۰۰,۰۰۰" },
    { id: 2, title: "کلبه چوبی در دل جنگل", image: "/images/city/kordestan.webp", city: "گیلان، ماسال", rate: "۴.۵", reviews: "۸", guests: "۴", rooms: "۲", amenity: "جکوزی", price: "۳,۲۰۰,۰۰۰" },
    { id: 3, title: "ویلا ساحلی در کیش", image: "/images/city/Kish.webp", city: "کیش", rate: "۴.۸", reviews: "۱۱۵", guests: "۱۰", rooms: "۴", amenity: "استخر", price: "۱۲,۰۰۰,۰۰۰" },
    { id: 4, title: "ویلا ساحلی در کیش", image: "/images/city/Kish.webp", city: "کیش", rate: "۴.۷", reviews: "۹۸", guests: "۱۰", rooms: "۴", amenity: "استخر", price: "۱۲,۰۰۰,۰۰۰" },
    { id: 5, title: "خانه سنتی در اصفهان", image: "/images/city/Esfahan.webp", city: "اصفهان", rate: "۴.۴", reviews: "۳۲", guests: "۶", rooms: "۳", amenity: "حیاط", price: "۲,۸۰۰,۰۰۰" },
    { id: 6, title: "ویلا مدرن در رامسر", image: "/images/city/Shomal.webp", city: "مازندران، رامسر", rate: "۴.۶", reviews: "۴۱", guests: "۶", rooms: "۲", amenity: "استخر", price: "۲,۸۰۰,۰۰۰" },
];

const villaFilters = [
    { id: 1, name: "price", title: "محدوده قیمت (تومان)", options: ["کمتر از ۱ میلیون", "۱ تا ۵ میلیون", "۵ تا ۱۰ میلیون", "بیشتر از ۱۰ میلیون"] },
    { id: 2, name: "amenities", title: "امکانات", options: ["استخر", "جکوزی", "پارکینگ", "باربیکیو", "اینترنت", "سونا"] },
    { id: 3, name: "type", title: "نوع اقامتگاه", options: ["ویلا", "سوئیت", "کلبه", "آپارتمان"] },
];

const options = [
    { id: 1, text: "3 خواب", icon: BedDouble },
    { id: 2, text: "استخر", icon: Waves },
    { id: 3, text: "جکوزی", icon: Bath },
    { id: 4, text: "پارکینگ", icon: CarFront },
];

const dates = [
    { id: 1, label: "تاریخ ورود", date: "16 / 06 / 1403" },
    { id: 2, label: "تاریخ خروج", date: "16 / 06 / 1403" },
];

const tabs = ["توضیحات", "امکانات", "قوانین", "نظرات"];

const descriptionLines = [
    "این ویلا با طراحی مدرن و امکانات کامل، مکانی ایده‌آل برای اقامت‌های خانوادگی و دوستانه است.",
    "فضای باز و دلباز، استخر اختصاصی و چشم‌انداز بی‌نظیر جنگل و دریا، آرامشی خاص را برای شما به ارمغان می‌آورد.",
    "داخل ویلا شامل 3 اتاق خواب مجهز، آشپزخانه کامل، پذیرایی بزرگ و نورگیر است.",
    "حیاط جنگلی با باربیکیو و فضای نشیمن، شب‌های دلنشینی را برایتان رقم می‌زند.",
    "دسترسی آسان به ساحل و مراکز خرید، این ویلا را به انتخابی عالی برای سفر تبدیل کرده است.",
];

const facilities = [
    "استخر رو باز",
    "جکوزی",
    "سونا",
    "باربیکیو",
    "آشپزخانه",
    "پارکینگ",
];

export {menuItems,villas,reasons,comments,footerGroups,destinations,aboutFeatures,villaList,villaFilters,options, dates, tabs, descriptionLines, facilities}