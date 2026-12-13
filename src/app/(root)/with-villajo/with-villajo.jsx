const features = [
    {
        id: 1,
        text: "جستجوی سریع و آسان",
        icon: <svg className="with-villajo2-3-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="rgb(0, 0, 0)" d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>,
    },
    {
        id: 2,
        text: "اعلان های ویژه و تخفیف ها",
        icon: <svg className="with-villajo2-3-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="rgb(0, 0, 0)" d="M224 0c-13.3 0-24 10.7-24 24l0 9.7C118.6 45.3 56 115.4 56 200l0 14.5c0 37.7-10 74.7-29 107.3L5.1 359.2C1.8 365 0 371.5 0 378.2 0 399.1 16.9 416 37.8 416l372.4 0c20.9 0 37.8-16.9 37.8-37.8 0-6.7-1.8-13.3-5.1-19L421 321.7c-19-32.6-29-69.6-29-107.3l0-14.5c0-84.6-62.6-154.7-144-166.3l0-9.7c0-13.3-10.7-24-24-24zM392.4 368l-336.9 0 12.9-22.1C91.7 306 104 260.6 104 214.5l0-14.5c0-66.3 53.7-120 120-120s120 53.7 120 120l0 14.5c0 46.2 12.3 91.5 35.5 131.4L392.4 368zM156.1 464c9.9 28 36.6 48 67.9 48s58-20 67.9-48l-135.8 0z"/></svg>,
    },
    {
        id: 3,
        text: "مدیریت رزرو ها",
        icon: <svg className="with-villajo2-3-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="rgb(0, 0, 0)" d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>,
    },
    {
        id: 4,
        text: "پشتیبانی 24 ساعته",
        icon: <svg className="with-villajo2-3-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="rgb(0, 0, 0)" d="M224 64c-79 0-144.7 57.3-157.7 132.7 9.3-3 19.3-4.7 29.7-4.7l16 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-16 0c-53 0-96-43-96-96l0-64C0 100.3 100.3 0 224 0S448 100.3 448 224l0 168.1c0 66.3-53.8 120-120.1 120l-87.9-.1-32 0c-26.5 0-48-21.5-48-48s21.5-48 48-48l32 0c26.5 0 48 21.5 48 48l0 0 40 0c39.8 0 72-32.2 72-72l0-20.9c-14.1 8.2-30.5 12.8-48 12.8l-16 0c-26.5 0-48-21.5-48-48l0-96c0-26.5 21.5-48 48-48l16 0c10.4 0 20.3 1.6 29.7 4.7-13-75.3-78.6-132.7-157.7-132.7z"/></svg>,
    },
]

const WithVillajo = () => {
    return (
        <div className="with-villajo-main">

            <div className="with-villajo1">
                <img className="with-villajo-pic" src="/images/banner-villajo-phone.webp" alt="اپلیکیشن ویلاجو" />
            </div>

            <div className="with-villajo2">
                <p className="with-villajo2-1">همیشه و همه جا ، با ویلاجو</p>
                <p className="with-villajo2-2">رزرو اقامتگاه در سریع ترین زمان ، با اپلیکیشن ویلاجو</p>

                {features.map((item) => (
                    <div className="with-villajo2-3" key={item.id}>
                        {item.icon}
                        <p className="with-villajo2-3-2">{item.text}</p>
                    </div>
                ))}

                <div className="with-villajo2-4">
                    <img className="with-villajo2-4-1" src="/images/app-stores-app-store.webp" alt="App Store" />
                    <img className="with-villajo2-4-1" src="/images/app-stores-google-play.webp" alt="Google Play" />
                </div>
            </div>

        </div>
    )
}

export default WithVillajo;
