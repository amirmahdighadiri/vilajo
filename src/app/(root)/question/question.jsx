// سوال‌ها اینجا یک بار نوشته شدن و پایین با map نمایش داده میشن
const questions = [
    { id: 1, text: "چطور می توانم رزرو کنم؟" },
    { id: 2, text: "آیا امکان لغو رزرو وجود دارد؟" },
    { id: 3, text: "قیمت ها شامل چه مواردی است؟" },
    { id: 4, text: "آیا امکان پرداخت در محل وجود دارد؟" },
    { id: 5, text: "چگونه با پشتیبانی تماس بگیریم؟" },
    { id: 6, text: "تعرفه اقامتگاه ها چگونه محاسبه می شود؟" },
]

const Question = () => {
    return (
        <div className="question">

            <p className="question-titr">سوالات متداول</p>

            {questions.map((item) => (
                <div className="question-1" key={item.id}>
                    <svg className="question-1-2 lucide lucide-plus preview-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>

                    <p className="question-1-1">
                        {item.text}
                    </p>
                </div>
            ))}

            <img className="question-pic" src="/images/banner-Design_pic2.webp" alt="سوالات متداول" />
        </div>
    )
}

export default Question;
