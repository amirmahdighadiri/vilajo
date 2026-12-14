import {
    Gem,
    Headset,
    ShieldCheck,
    Star,
    BedDouble,
    Waves,
    Bath,
    CarFront,
    Search,
    Bell,
    CalendarCheck,
    ClipboardCheck
} from "lucide-react";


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

const questions = [
    {
        id: 1,
        title: "چطور می‌تونم از ویلاجو اقامتگاه رزرو کنم؟",
        answer:
            "کافیه اقامتگاه موردنظرت رو جستجو کنی، تاریخ ورود و خروج رو انتخاب کنی و مراحل رزرو رو انجام بدی.",
    },
    {
        id: 2,
        title: "آیا امکان لغو رزرو وجود داره؟",
        answer:
            "بله، شرایط لغو رزرو با توجه به قوانین هر اقامتگاه متفاوته و قبل از رزرو می‌تونی اون‌ها رو مشاهده کنی.",
    },
    {
        id: 3,
        title: "چطور می‌تونم با میزبان ارتباط برقرار کنم؟",
        answer:
            "بعد از ثبت رزرو می‌تونی از طریق اطلاعات ارتباطی در اختیار قرارگرفته با میزبان در تماس باشی.",
    },
    {
        id: 4,
        title: "آیا پرداخت از طریق ویلاجو امنه؟",
        answer:
            "بله، پرداخت‌ها از طریق درگاه پرداخت امن انجام می‌شن.",
    },
    {
        id: 5,
        title: "چطور می‌تونم رزرو خودم رو پیگیری کنم؟",
        answer:
            "از طریق حساب کاربری و بخش رزروهای من می‌تونی وضعیت رزروت رو مشاهده کنی.",
    },
    {
        id: 6,
        title: "چطور با پشتیبانی ویلاجو ارتباط بگیرم؟",
        answer:
            "می‌تونی از طریق راه‌های ارتباطی درج‌شده در سایت با پشتیبانی ویلاجو تماس بگیری.",
    },
];

const appFeatures = [
    {
        icon: Search,
        title: "جستجوی سریع و آسان",
        description: "اقامتگاه مورد نظرت رو راحت و سریع پیدا کن.",
    },
    {
        icon: Bell,
        title: "اعلان‌های ویژه و تخفیف‌ها",
        description: "از پیشنهادها و تخفیف‌های ویژه باخبر شو.",
    },
    {
        icon: ClipboardCheck,
        title: "مدیریت رزروها",
        description: "رزروهای خودت رو به‌سادگی مدیریت و پیگیری کن.",
    },
    {
        icon: Headset,
        title: "پشتیبانی ۲۴ ساعته",
        description: "در تمام مراحل رزرو همراهت هستیم.",
    },
];

const features = [
    { icon: Search, title: "جستجوی سریع و آسان", description: "ویلا را با شهر، تاریخ و امکانات پیدا کنید" },
    { icon: Bell, title: "اعلان‌های ویژه و تخفیف‌ها", description: "از پیشنهادهای تازه زودتر باخبر شوید" },
    { icon: CalendarCheck, title: "مدیریت رزروها", description: "رزروهای خود را یک‌جا ببینید" },
    { icon: Headset, title: "پشتیبانی ۲۴ ساعته", description: "همیشه یک نفر پاسخ‌گوی شماست" },
];

export {menuItems,villas,reasons,comments,footerGroups,destinations,aboutFeatures,villaList,villaFilters,options, dates, tabs, descriptionLines, facilities,questions,appFeatures,features}