import React from 'react';
import Link from "next/link";
import {ArrowLeft} from "lucide-react";
import {villas} from "../../../../data/index"
import VillaCard from "../../../../components/common/VillaCard/VillaCard";

function PopularVillas() {
    return (
        <section className="container mx-auto px-4 py-12 sm:py-16">
            {/*<!-- ! -------------------- Section Heading -------------------- ! -->*/}
            <div className="mb-8 flex items-center justify-between gap-4">

                <div>
                    <h2 className="text-xl font-bold text-primary sm:text-2xl lg:text-3xl">
                        ویلاهای منتخب
                    </h2>

                    <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                        اقامتگاه‌های خاص برای تجربه‌های متفاوت
                    </p>
                </div>

                <Link
                    href="/villas"
                    className="flex shrink-0 items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent"
                >
                    مشاهده همه
                    <ArrowLeft size={18}/>
                </Link>

            </div>

            {/*<!-- ! -------------------- Villa Cards -------------------- ! -->*/}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                {villas.map((villa) => (
                    <VillaCard key={villa.id} {...villa} />
                ))}

            </div>

        </section>
    );
}

export default PopularVillas;