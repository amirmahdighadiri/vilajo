
import Link from "next/link";
import DestinationCard from "./components/DestinationCard";
import { ArrowLeft } from "lucide-react";
import {destinations} from "../../../../data/index"
import SectionTitle from "@/components/common/SectionTitle/SectionTitle";

export default function Destinations() {
    return (
        <section className="mx-auto mb-12 mt-16 container">
            {/*<!-- ! -------------------- Section Header -------------------- ! -->*/}
            <SectionTitle title="مقاصد محبوب" subTitle="بهترین مقاصد برای یک سفر فراموش نشدنی" link="/" />
            {/*<!-- ! -------------------- Destination Cards -------------------- ! -->*/}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {destinations.map((destination) => (
                    <DestinationCard key={destination.id}{...destination}/>
                ))}
            </div>
        </section>
    );
}
