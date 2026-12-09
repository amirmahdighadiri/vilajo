import { Fragment } from "react"

// داده‌های تکراری اینجا یک بار نوشته شدن و پایین با map نمایش داده میشن

const options = [
    {
        id: 1,
        text: "3 خواب",
        icon: <svg className="option1-1 lucide lucide-bed-double preview-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#424242" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/></svg>,
    },
    {
        id: 2,
        text: "استخر",
        icon: <svg className="option1-1 lucide lucide-waves-ladder preview-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 5a2 2 0 0 0-2 2v11"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M7 13h10"/><path d="M7 9h10"/><path d="M9 5a2 2 0 0 0-2 2v11"/></svg>,
    },
    {
        id: 3,
        text: "جکوزی",
        icon: <svg className="option1-1 lucide lucide-bath preview-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 4 8 6"/><path d="M17 19v2"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/></svg>,
    },
    {
        id: 4,
        text: "پارکینگ",
        icon: <svg className="option1-1 lucide lucide-square-letter-p preview-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#424242" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16"/><rect width="18" height="18" x="3" y="3" rx="2"/></svg>,
    },
]

// کاراکتر \u200F فقط باعث میشه تاریخ مثل قبل راست‌به‌چپ نمایش داده بشه
const dates = [
    { id: 1, label: "تاریخ ورود", date: "\u200F16 / 06 / 1403" },
    { id: 2, label: "تاریخ خروج", date: "\u200F16 / 06 / 1403" },
]

const tabs = ["توضیحات", "امکانات", "قوانین", "نظرات"]

const descriptionLines = [
    "این ویلا با طراحی مدرن و امکانات کامل، مکانی ایده‌آل برای اقامت‌های خانوادگی و دوستانه است.",
    "فضای باز و دلباز، استخر اختصاصی و چشم‌انداز بی‌نظیر جنگل و دریا، آرامشی خاص را برای شما به ارمغان می‌آورد.",
    "داخل ویلا شامل 3 اتاق خواب مجهز، آشپزخانه کامل، پذیرایی بزرگ و نورگیر است.",
    "حیاط جنگلی با باربیکیو و فضای نشیمن، شب‌های دلنشینی را برایتان رقم می‌زند.",
    "دسترسی آسان به ساحل و مراکز خرید، این ویلا را به انتخابی عالی برای سفر تبدیل کرده است.",
]

// هر ردیف دو تا امکانات داره
const checkRows = [
    [{ text: "استخر رو باز", className: "option-check1" }, { text: "جکوزی", className: "option-check2" }],
    [{ text: "سونا", className: "option-check1" }, { text: "باربیکیو", className: "option-check4" }],
    [{ text: "آشپزخانه", className: "option-check1" }, { text: "پارکینگ", className: "option-check2" }],
]

const VillaReservation = () => {
    return (
        <div className="villas-info">

            <img className="villas-info-image" src="/images/city-Villa-Ramsar1.webp" alt="ویلا استخردار لوکس در شمال" />
            <p className="describtion">
                توضیحات
            </p>

            <h3 className="location-name">ویلا استخردار لوکس در شمال</h3>

            <div className="city">
                <svg className="city1 lucide lucide-map-pin preview-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#424242" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                <p className="city2">مازندران ، نمک آبرود</p>
            </div>

            {/* امکانات اصلی */}
            <div className="option">
                {options.map((item) => (
                    <div className="option1" key={item.id}>
                        {item.icon}
                        <p className="option1-2">{item.text}</p>
                    </div>
                ))}
            </div>

            <div className="villas-info-section">

                {/* ستون تاریخ و نقشه */}
                <div className="villas-info-section1">

                    <div className="villas-info-section1-1">
                        <h2 className="villas-info-section1-1-1">تاریخ</h2>

                        {dates.map((item) => (
                            <div className="villas-info-section1-1-2" key={item.id}>
                                <p className="villas-info-section1-1-2-1">{item.label}</p>
                                <div className="section2">
                                    <svg className="villas-info-section1-1-2-2 lucide lucide-calendar-days preview-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/></svg>
                                    <p className="villas-info-section1-1-2-3">{item.date}</p>
                                </div>
                            </div>
                        ))}

                        <button className="villas-info-section1-1-3">ثبت درخواست</button>

                        <p className="villas-info-section1-1-4">امکان لغو رایگان تا 21 روز قبل وجود دارد</p>
                    </div>

                    <div className="villas-info-section1-2-map">
                        <p className="location-titr">
                            موقعیت مکانی
                        </p>
                        <iframe
                            className="villas-info-section1-2-1-map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d819309.5851789056!2d50.1655319518955!3d36.66420750303427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8c02ccee58de41%3A0x467240dae474ff1!2sNamakabrud%20Telecabin!5e0!3m2!1sen!2s!4v1796842665954!5m2!1sen!2s"
                            title="Google Map Location"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                        />
                    </div>
                </div>

                {/* ستون قیمت و توضیحات */}
                <div className="villas-info-section2">

                    <div className="villas-info-section2-1">
                        <div className="villas-info-section2-1-1">
                            <p className="villas-info-section2-1-1-1">
                                قیمت : شبانه از 8,500,000
                            </p>
                            <button className="villas-info-section2-1-1-2">رزرو کنید</button>
                        </div>
                    </div>

                    <div className="villas-info-section2-2-1">
                        {tabs.map((tab, index) => (
                            <p
                                className={index === 0 ? "villas-info-section2-2-1-1" : "villas-info-section2-2-1-2"}
                                key={tab}
                            >
                                {tab}
                            </p>
                        ))}
                    </div>

                    <div className="villas-info-section2-2">
                        <p className="villas-info-section2-2-text">
                            {descriptionLines.map((line, index) => (
                                <Fragment key={index}>
                                    {index > 0 && <br />}
                                    {line}
                                </Fragment>
                            ))}
                        </p>

                        {checkRows.map((row, rowIndex) => (
                            <div className="optin-check-main" key={rowIndex}>
                                {row.map((item) => (
                                    <div className={item.className} key={item.text}>
                                        <svg className="option-check1-1 lucide lucide-check preview-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F3D2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                                        <p className="option-heck1-2">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VillaReservation;
