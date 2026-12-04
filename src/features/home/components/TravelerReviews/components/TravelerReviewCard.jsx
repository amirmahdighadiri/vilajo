import React from 'react';

function TravelerReviewCard({name,text,date}) {
    return (
        <article className="rounded-3xl border border-stone bg-surface p-5 shadow-sm transition-shadow hover:shadow-md">

            {/*<!-- ! -------------------- User -------------------- ! -->*/}
            <div className="mb-5 flex items-center gap-3">

                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background font-bold text-primary">
                    {name.charAt(0)}
                </div>

                <div>
                    <h3 className="text-sm font-bold text-primary">
                        {name}
                    </h3>

                    <span className="mt-1 block text-xs text-gray-400">
                        مسافر ویلاجو
                    </span>
                </div>

            </div>
            {/*<!-- ! -------------------- Comment -------------------- ! -->*/}
            <p className="min-h-16 text-sm leading-7 text-gray-600">
                {text}
            </p>
            {/*<!-- ! -------------------- Date -------------------- ! -->*/}

            <div className="mt-5 border-t border-stone pt-4 text-left text-xs text-gray-400">
                {date}
            </div>

        </article>
    );
}

export default TravelerReviewCard;