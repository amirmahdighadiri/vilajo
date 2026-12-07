import React from 'react';

function ReasonCard({title , description , icon}) {
    const Icon = icon;

    return (
        <div className="flex flex-col items-center justify-center bg-surface px-4 py-8 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-background text-primary">
                <Icon size={28} strokeWidth={1.8}/>
            </div>

            <h3 className="mb-2 text-sm font-bold text-primary">
                {title}
            </h3>

            <p className="text-xs leading-6 text-gray-500">
                {description}
            </p>

        </div>
    );
}

export default ReasonCard;