import React from "react";
import Breadcrumb from "../../../components/lsyout/Breadcrumb/Breadcrumb";
import VillasSearchBar from "../../../features/villas/components/VillasSearchBar";
import VillasFilters from "../../../features/villas/components/VillasFilters";
import VillaListCard from "../../../features/villas/components/VillaListCard";
import VillasPagination from "../../../features/villas/components/VillasPagination";
import { villaList } from "../../../data/index";
import { ArrowDownUp } from "lucide-react";

export const metadata = {
    title: "ویلاها",
};

function Page() {
    return (
        <div className="relative min-h-0 w-full">
            <div className="container px-4 sm:px-5 lg:px-0">
                {/* <!-- ! -------------------- Breadcrumb -------------------- ! --> */}
                <div className="pt-5 text-xs sm:pt-8 sm:text-sm lg:pt-10">
                    <Breadcrumb path={["villas"]} />
                </div>

                {/* <!-- ! -------------------- Search Bar -------------------- ! --> */}
                <VillasSearchBar />

                {/* <!-- ! -------------------- Filters & Villas -------------------- ! --> */}
                <div className="mb-10 mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
                    {/* <!-- ! -------------------- Filters (right side) -------------------- ! --> */}
                    <div className="flex-1">
                        <VillasFilters />
                    </div>
                    {/* <!-- ! -------------------- Villas (left side) -------------------- ! --> */}
                    <section className="min-w-0 flex-3">
                        {/* <!-- ! -------------------- Sort -------------------- ! --> */}
                        <div className="mb-5 flex items-center justify-between gap-3">
                            <p className="text-xs text-gray-500 sm:text-sm">
                                {villaList.length} اقامتگاه پیدا شد
                            </p>

                            <label className="flex items-center gap-2 rounded-xl border border-stone bg-surface px-3 py-2 text-xs text-primary sm:text-sm">
                                <ArrowDownUp size={16} aria-hidden="true" />
                                <span className="shrink-0">مرتب‌سازی:</span>
                                <select
                                    defaultValue="popular"
                                    className="cursor-pointer bg-transparent font-medium outline-none"
                                >
                                    <option value="popular">محبوب‌ترین</option>
                                    <option value="cheap">ارزان‌ترین</option>
                                    <option value="expensive">گران‌ترین</option>
                                    <option value="rate">بیشترین امتیاز</option>
                                </select>
                            </label>
                        </div>
                        {/* <!-- ! -------------------- Villa Cards -------------------- ! --> */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {villaList.map((villa) => (
                                <VillaListCard key={villa.id} {...villa} />
                            ))}
                        </div>
                        {/* <!-- ! -------------------- Pagination -------------------- ! --> */}
                        <VillasPagination />
                    </section>
                </div>
            </div>
        </div>
    );
}

export default Page;