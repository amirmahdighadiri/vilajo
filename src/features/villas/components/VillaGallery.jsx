"use client";

import { useState, useRef, useEffect } from "react";
import {
    Camera,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

const toFa = (n) =>
    String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

const images = [
    "/images/gallery/1.jpg",
    "/images/gallery/2.jpg",
    "/images/gallery/3.jpg",
    "/images/gallery/4.jpg",
    "/images/gallery/5.jpg",
];

function VillaGallery() {
    const [active, setActive] = useState(0);
    const thumbRefs = useRef([]);

    const next = () => {
        setActive((i) => (i + 1) % images.length);
    };

    const prev = () => {
        setActive((i) => (i - 1 + images.length) % images.length);
    };

    useEffect(() => {
        thumbRefs.current[active]?.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "smooth",
        });
    }, [active]);

    return (
        <div
            className="mt-7 grid h-[380px] grid-cols-[84px_minmax(0,1fr)] gap-2.5 max-md:h-[320px] max-md:grid-cols-1 max-md:grid-rows-[minmax(0,1fr)_70px]"
            dir="rtl"
        >
            {/* <!-- ! -------------------- Thumbnails -------------------- ! --> */}

            <div className="flex flex-col gap-2 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-md:order-2 max-md:flex-row max-md:overflow-x-auto max-md:overflow-y-hidden">

                {images.map((src, i) => (
                    <button
                        key={src}
                        type="button"
                        ref={(el) => {
                            thumbRefs.current[i] = el;
                        }}
                        onClick={() => setActive(i)}
                        aria-label={`نمایش عکس ${toFa(i + 1)}`}
                        aria-pressed={i === active}
                        className={`flex-[0_0_calc((100%_-_32px)_/_4.5)] cursor-pointer overflow-hidden rounded-xl border-2 p-0 transition-all duration-200 max-md:flex-[0_0_90px] ${
                            i === active
                                ? "border-primary opacity-100"
                                : "border-transparent opacity-60 hover:opacity-90"
                        }`}
                    >
                        <img
                            src={src}
                            alt=""
                            loading="lazy"
                            className="block h-full w-full object-cover"
                        />
                    </button>
                ))}

            </div>

            {/* <!-- ! -------------------- Main Image -------------------- ! --> */}

            <div className="group relative min-w-0 overflow-hidden rounded-2xl bg-stone max-md:order-1">

                <img
                    src={images[active]}
                    alt={`عکس ${toFa(active + 1)} ویلا`}
                    className="block h-full w-full object-cover"
                />

                {/* <!-- ! -------------------- Previous Button -------------------- ! --> */}

                <button
                    type="button"
                    onClick={prev}
                    aria-label="عکس قبلی"
                    className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-primary opacity-0 shadow-sm transition-all duration-200 hover:bg-white group-hover:opacity-100"
                >
                    <ChevronRight size={20} />
                </button>

                {/* <!-- ! -------------------- Next Button -------------------- ! --> */}

                <button
                    type="button"
                    onClick={next}
                    aria-label="عکس بعدی"
                    className="absolute left-3 top-1/2 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-primary opacity-0 shadow-sm transition-all duration-200 hover:bg-white group-hover:opacity-100"
                >
                    <ChevronLeft size={20} />
                </button>

                {/* <!-- ! -------------------- Image Counter -------------------- ! --> */}

                <div
                    className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-black/55 px-2.5 py-1 text-xs text-white"
                    dir="rtl"
                >
                    <Camera size={15} />
                    <span>
                        {toFa(active + 1)} / {toFa(images.length)}
                    </span>
                </div>

            </div>
        </div>
    );
}

export default VillaGallery;
