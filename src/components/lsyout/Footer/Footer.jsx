import React from 'react';

// داده‌های تکراری اینجا یک بار نوشته شدن و پایین با map نمایش داده میشن

const villas = [
    { id: 1, image: "/images/city-Ramsar1.webp", title: "ویلا مدرن در رامسر", city: "رامسر", features: "2 اتاق خواب ، استخر ، پارکینگ", price: "از 2,800,000 تومان / شب" },
    { id: 2, image: "/images/city-Ramsar1.webp", title: "ویلا مدرن در رامسر", city: "رامسر", features: "2 اتاق خواب ، استخر ، پارکینگ", price: "از 2,800,000 تومان / شب" },
    { id: 3, image: "/images/city-Ramsar1.webp", title: "ویلا مدرن در رامسر", city: "رامسر", features: "2 اتاق خواب ، استخر ، پارکینگ", price: "از 2,800,000 تومان / شب" },
    { id: 4, image: "/images/city-Ramsar1.webp", title: "ویلا مدرن در رامسر", city: "رامسر", features: "2 اتاق خواب ، استخر ، پارکینگ", price: "از 2,800,000 تومان / شب" },
]

const reasons = [
    {
        id: 1,
        title: "اقامتگاه های متنوع",
        text: "از ویلا های لوکس تا اقامتگاه های اقتصادی",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F3D2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-gem preview-icon"><path d="M10.5 3 8 9l4 13 4-13-2.5-6"/><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"/><path d="M2 9h20"/></svg>,
    },
    {
        id: 2,
        title: "رزرو آسان",
        text: "چند کلیک تا اقامتگاه دلخواه",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F3D2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check preview-icon"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>,
    },
    {
        id: 3,
        title: "پشتیبانی 24 ساعته",
        text: "همیشه در کنار شما",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F3D2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-headset preview-icon"><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/></svg>,
    },
    {
        id: 4,
        title: "تجربه های منحصر به فرد",
        text: "سفر ، آرامش ، لذت",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F3D2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star preview-icon"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>,
    },
]

const comments = [
    { id: 1, name: "سارا محمدی", text: "بهترین تجربه سفر ما در شمال بود . ویلا تمیز و اقامتگاه عالی .", date: "1403 / 02 / 08" },
    { id: 2, name: "مریم احمدی", text: "بهترین تجربه سفر ما در شمال بود .", date: "1403 / 05 / 08" },
    { id: 3, name: "علی رضایی", text: "بهترین تجربه سفر ما در شمال بود . ویلا تمیز و اقامتگاه عالی .", date: "1403 / 08 / 10" },
]

const footerLinks = [
    { id: 1, className: "footer2", title: "دسترسی سریع", links: ["خانه", "ویلاها", "مقاصد"] },
    { id: 2, className: "footer3", title: "پشتیبانی", links: ["سوالات متداول", "قوانین و مقررات", "تماس با ما"] },
]

function Footer(props) {
    return (
         <div className="villas-list">

            {/* عنوان بخش */}
            <div className="text-of-villas">
                <div className="view-moreB">
                    <p className="viewB">
                        مشاهده همه
                    </p>
                    <svg className="svg-arrowB" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"> <path fill="rgb(0, 0, 0)" d="M73.4 297.4C60.9 309.9 60.9 330.2 73.4 342.7L233.4 502.7C245.9 515.2 266.2 515.2 278.7 502.7C291.2 490.2 291.2 469.9 278.7 457.4L173.3 352L544 352C561.7 352 576 337.7 576 320C576 302.3 561.7 288 544 288L173.3 288L278.7 182.6C291.2 170.1 291.2 149.8 278.7 137.3C266.2 124.8 245.9 124.8 233.4 137.3L73.4 297.3z"/></svg>
                </div>

                <div className="tozih-of-villas">
                    <p className="titr-of-villas">
                        ویلاهای منتخب
                    </p>
                    <p className="titr-of-villa">
                        اقامتگاه های خاص برای تجربه های متفاوت
                    </p>
                </div>
            </div>

            {/* کارت ویلاها */}
            <div className="item-of-villas">
                {villas.map((villa) => (
                    <div className="item-of-villas-1" key={villa.id}>
                        <img className="item-of-villas-1-1" src={villa.image} alt={villa.title} />

                        <div className="item-of-villas-1-2">
                            <p className="item-of-villas-1-2-1">
                                {villa.title}
                            </p>
                        </div>

                        <div className="item-of-villas-1-3">
                            <div className="item-of-villas-1-3-1">
                                <svg className="item-of-villas-1-3-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"> <path fill="rgb(0, 0, 0)" d="M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z"/> </svg>
                                <p className="item-of-villas-1-3-3">
                                    {villa.city}
                                </p>
                            </div>
                            <p className="item-of-villas-1-3-4">
                                {villa.features}
                            </p>
                            <p className="item-of-villas-1-3-5">
                                {villa.price}
                            </p>
                        </div>

                        <button className="item-of-villas-1-4">
                            رزرو کنید
                        </button>
                        <svg className="item-of-villas-1-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="rgb(255, 255, 255)" d="M442.9 144C415.6 144 389.9 157.1 373.9 179.2L339.5 226.8C335 233 327.8 236.7 320.1 236.7C312.4 236.7 305.2 233 300.7 226.8L266.3 179.2C250.3 157.1 224.6 144 197.3 144C150.3 144 112.2 182.1 112.2 229.1C112.2 279 144.2 327.5 180.3 371.4C221.4 421.4 271.7 465.4 306.2 491.7C309.4 494.1 314.1 495.9 320.2 495.9C326.3 495.9 331 494.1 334.2 491.7C368.7 465.4 419 421.3 460.1 371.4C496.3 327.5 528.2 279 528.2 229.1C528.2 182.1 490.1 144 443.1 144zM335 151.1C360 116.5 400.2 96 442.9 96C516.4 96 576 155.6 576 229.1C576 297.7 533.1 358 496.9 401.9C452.8 455.5 399.6 502 363.1 529.8C350.8 539.2 335.6 543.9 320 543.9C304.4 543.9 289.2 539.2 276.9 529.8C240.4 502 187.2 455.5 143.1 402C106.9 358.1 64 297.7 64 229.1C64 155.6 123.6 96 197.1 96C239.8 96 280 116.5 305 151.1L320 171.8L335 151.1z"/></svg>
                    </div>
                ))}
            </div>

            {/* چرا ویلا جو */}
            <p className="vilajo1">
                چرا ویلا جو؟
            </p>

            <div className="vilajo">
                {reasons.map((reason) => (
                    <div className="vilajo2" key={reason.id}>
                        <div className="vilajo2-1">
                            {reason.icon}
                        </div>
                        <p className="vilajo2-2">
                            {reason.title}
                        </p>
                        <p className="vilajo2-3">
                            {reason.text}
                        </p>
                    </div>
                ))}
            </div>

            {/* نظرات */}
            <p className="comment">
                نظرات مسافران
            </p>

            <div className="comment-box">
                {comments.map((item) => (
                    <div className="comment-box1" key={item.id}>
                        <div className="comment-box1-1">
                            <img className="comment-box1-1-1" src="/images/banner-images.webp" alt={item.name} />
                            <p className="comment-box1-1-2">
                                {item.name}
                            </p>
                        </div>
                        <p className="comment-box1-2">
                            {item.text}
                        </p>
                        <p className="comment-box1-3">
                            {item.date}
                        </p>
                    </div>
                ))}
            </div>

            {/* بنر اپلیکیشن */}
            <div className="app">
                <img className="app-1" src="/images/banner-app.webp" alt="اپلیکیشن ویلاجو" />

                <div className="app-2">
                    <p className="app-2-1">
                        ویلاجو ، همیشه همراه شما
                    </p>
                    <p className="app-2-2">
                        اپلیکیشن ویلاجو را دانلود کنید و رزرو کنید .
                    </p>

                    <div className="app-3">
                        <div className="app3-1">
                            <img className="app3-1-1" src="/images/logo-app store.webp" alt="App Store" />
                        </div>
                        <div className="app3-2">
                            <img className="app3-1-1" src="/images/logo-google play.webp" alt="Google Play" />
                        </div>
                    </div>
                </div>
            </div>

            {/* فوتر */}
            <div className="footer">

                <div className="footer1">
                    <img className="footer1-1" src="/images/logo.webp" alt="ویلاجو" />

                    <div className="footer1-2">
                        <svg className="footer1-2-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="rgb(255, 255, 255)" d="M320.3 205C256.8 204.8 205.2 256.2 205 319.7C204.8 383.2 256.2 434.8 319.7 435C383.2 435.2 434.8 383.8 435 320.3C435.2 256.8 383.8 205.2 320.3 205zM319.7 245.4C360.9 245.2 394.4 278.5 394.6 319.7C394.8 360.9 361.5 394.4 320.3 394.6C279.1 394.8 245.6 361.5 245.4 320.3C245.2 279.1 278.5 245.6 319.7 245.4zM413.1 200.3C413.1 185.5 425.1 173.5 439.9 173.5C454.7 173.5 466.7 185.5 466.7 200.3C466.7 215.1 454.7 227.1 439.9 227.1C425.1 227.1 413.1 215.1 413.1 200.3zM542.8 227.5C541.1 191.6 532.9 159.8 506.6 133.6C480.4 107.4 448.6 99.2 412.7 97.4C375.7 95.3 264.8 95.3 227.8 97.4C192 99.1 160.2 107.3 133.9 133.5C107.6 159.7 99.5 191.5 97.7 227.4C95.6 264.4 95.6 375.3 97.7 412.3C99.4 448.2 107.6 480 133.9 506.2C160.2 532.4 191.9 540.6 227.8 542.4C264.8 544.5 375.7 544.5 412.7 542.4C448.6 540.7 480.4 532.5 506.6 506.2C532.8 480 541 448.2 542.8 412.3C544.9 375.3 544.9 264.5 542.8 227.5zM495 452C487.2 471.6 472.1 486.7 452.4 494.6C422.9 506.3 352.9 503.6 320.3 503.6C287.7 503.6 217.6 506.2 188.2 494.6C168.6 486.8 153.5 471.7 145.6 452C133.9 422.5 136.6 352.5 136.6 319.9C136.6 287.3 134 217.2 145.6 187.8C153.4 168.2 168.5 153.1 188.2 145.2C217.7 133.5 287.7 136.2 320.3 136.2C352.9 136.2 423 133.6 452.4 145.2C472 153 487.1 168.1 495 187.8C506.7 217.3 504 287.3 504 319.9C504 352.5 506.7 422.6 495 452z"/></svg>
                        <svg className="footer1-2-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="rgb(255, 255, 255)" d="M320 72C183 72 72 183 72 320C72 457 183 568 320 568C457 568 568 457 568 320C568 183 457 72 320 72zM435 240.7C431.3 279.9 415.1 375.1 406.9 419C403.4 437.6 396.6 443.8 390 444.4C375.6 445.7 364.7 434.9 350.7 425.7C328.9 411.4 316.5 402.5 295.4 388.5C270.9 372.4 286.8 363.5 300.7 349C304.4 345.2 367.8 287.5 369 282.3C369.2 281.6 369.3 279.2 367.8 277.9C366.3 276.6 364.2 277.1 362.7 277.4C360.5 277.9 325.6 300.9 258.1 346.5C248.2 353.3 239.2 356.6 231.2 356.4C222.3 356.2 205.3 351.4 192.6 347.3C177.1 342.3 164.7 339.6 165.8 331C166.4 326.5 172.5 322 184.2 317.3C256.5 285.8 304.7 265 328.8 255C397.7 226.4 412 221.4 421.3 221.2C423.4 221.2 427.9 221.7 430.9 224.1C432.9 225.8 434.1 228.2 434.4 230.8C434.9 234 435 237.3 434.8 240.6z"/></svg>
                        <svg className="footer1-2-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="rgb(255, 255, 255)" d="M160 96C124.7 96 96 124.7 96 160L96 480C96 515.3 124.7 544 160 544L480 544C515.3 544 544 515.3 544 480L544 160C544 124.7 515.3 96 480 96L160 96zM165 266.2L231.5 266.2L231.5 480L165 480L165 266.2zM236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160C219.5 160 236.7 177.2 236.7 198.5zM413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480L413.9 480z"/></svg>
                    </div>
                </div>

                {footerLinks.map((group) => (
                    <div className={group.className} key={group.id}>
                        <p className="footer3-1">
                            {group.title}
                        </p>
                        {group.links.map((link) => (
                            <p className="footer3-2" key={link}>
                                {link}
                            </p>
                        ))}
                    </div>
                ))}

                <div className="footer4">
                    <p className="footer4-1">
                        عضویت در خبرنامه
                    </p>
                    <input className="footer4-2" type="email" placeholder="ایمیل خود را وارد کنید" />
                    <button className="footer4-3">
                        ارسال
                    </button>
                </div>
            </div>

        </div>
    );
}

export default Footer;