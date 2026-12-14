"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import {questions} from '../../../data/index'


function Question() {
    const [activeQuestion, setActiveQuestion] = useState(null);

    const toggleQuestion = (id) => {
        setActiveQuestion((prev) => (prev === id ? null : id));
    };

    return (
        <section className="bg-background py-16 md:py-24">
            <div className="container">
                {/* <!-- ! -------------------- Section Title -------------------- ! --> */}
                <div className="mb-10 text-center md:mb-14">
                    <span className="mb-3 inline-block text-sm font-medium text-primary">
                        پاسخ پرسش‌های شما
                    </span>
                    <h2 className="text-2xl font-bold text-primary md:text-4xl">
                        سوالات متداول
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-gray-500 md:text-base">
                        پاسخ سوالات پرتکرار درباره رزرو اقامتگاه و خدمات ویلاجو رو
                        اینجا پیدا می‌کنی.
                    </p>
                </div>
                {/* <!-- ! -------------------- Questions & Image -------------------- ! --> */}
                <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
                    {/* <!-- ! -------------------- Questions -------------------- ! --> */}
                    <div className="flex flex-col gap-4">
                        {questions.map((question) => {
                            const isOpen = activeQuestion === question.id;

                            return (
                                <div key={question.id} className="overflow-hidden rounded-2xl border border-stone bg-surface">
                                    <button
                                        type="button"
                                        onClick={() => toggleQuestion(question.id)}
                                        aria-expanded={isOpen}
                                        aria-controls={`question-${question.id}`}
                                        className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-right"
                                    >
                                        <span className="text-sm font-semibold leading-7 text-primary md:text-base">
                                            {question.title}
                                        </span>

                                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                                            {isOpen ? (
                                                <Minus size={18} />
                                            ) : (
                                                <Plus size={18} />
                                            )}
                                        </span>
                                    </button>

                                    {isOpen && (
                                        <div
                                            id={`question-${question.id}`}
                                            className="border-t border-stone px-5 py-4"
                                        >
                                            <p className="text-sm leading-8 text-gray-500">
                                                {question.answer}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                    {/* <!-- ! -------------------- Question Image -------------------- ! --> */}
                    <div className="relative mx-auto w-full max-w-lg">
                        <img
                            src="/images/banner/Design_pic2.webp"
                            alt="سوالات متداول ویلاجو"
                            width={600}
                            height={500}
                            className="h-auto w-full rounded-3xl object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Question;
