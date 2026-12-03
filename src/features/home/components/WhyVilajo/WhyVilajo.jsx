import React from 'react';
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";
import {reasons} from "../../../../data/index";
import ReasonCard from "./components/ReasonCard";

function WhyVilajo(props) {
    return (
        <section className="container mx-auto px-4 py-8">
            {/*<!-- ! -------------------- Section Heading -------------------- ! -->*/}
           <SectionTitle title="چرا ویلاجو؟" />
            {/*<!-- ! -------------------- Reasons Cards -------------------- ! -->*/}
            <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-stone bg-surface sm:grid-cols-2 lg:grid-cols-4 divide-x divide-stone">
                {reasons.map((reason, index) => (
                    <ReasonCard key={reason.id} {...reason} />
                ))}
            </div>
        </section>
    );
}

export default WhyVilajo;