import React from 'react';
import Link from "next/link";
import {ArrowLeft} from "lucide-react";

function SectionTitle({title , subTitle , link}) {
    return (
        <div className="mb-8 flex items-center justify-between gap-4">
            <div>
                <h2 className="text-xl font-bold text-primary sm:text-2xl lg:text-3xl">
                    {title}
                </h2>
                {subTitle && <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                    {subTitle}
                </p>}
            </div>
            {link &&
                <Link href={link} className="flex shrink-0 items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent">
                    مشاهده همه
                    <ArrowLeft size={18}/>
                </Link>
            }

        </div>
    );
}

export default SectionTitle;