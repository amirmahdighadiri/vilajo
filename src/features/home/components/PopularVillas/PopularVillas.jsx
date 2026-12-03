import React from 'react';
import Link from "next/link";
import {ArrowLeft} from "lucide-react";
import {villas} from "../../../../data/index"
import VillaCard from "../../../../components/common/VillaCard/VillaCard";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

function PopularVillas() {
    return (
        <section className="container mx-auto px-4 py-12 sm:py-16">
            {/*<!-- ! -------------------- Section Heading -------------------- ! -->*/}
            <SectionTitle title="ویلاهای منتخب" subTitle="اقامتگاه‌های خاص برای تجربه‌های متفاوت" link="/"/>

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