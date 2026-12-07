import React from "react";
import { villaFilters } from "../../../data/index";

function VillasFilters() {
    return (
        <aside className="w-full shrink-0 rounded-3xl border border-stone bg-surface px-5 py-5 shadow-[0_0_10px_var(--color-stone)]">
            {/* <!-- ! -------------------- Header -------------------- ! --> */}
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-primary">فیلترها</h2>
                <button
                    type="button"
                    className="cursor-pointer text-xs text-gray-500 transition-colors hover:text-primary"
                >
                    حذف فیلترها
                </button>
            </div>
            {/* <!-- ! -------------------- Filter Groups -------------------- ! --> */}
            <div className="divide-y divide-stone mt-5 space-y-5">
                {villaFilters.map((group) => (
                    <fieldset key={group.id} className="pb-5">
                        <legend className="mb-3 text-sm font-bold text-primary">
                            {group.title}
                        </legend>

                        <div className="space-y-3">
                            {group.options.map((option) => (
                                <label
                                    key={option}
                                    className="flex cursor-pointer items-center gap-3 text-sm text-gray-600 transition-colors hover:text-primary"
                                >
                                    <input
                                        type="checkbox"
                                        name={group.name}
                                        value={option}
                                        className="size-4 cursor-pointer rounded border-stone accent-primary"
                                    />
                                    {option}
                                </label>
                            ))}
                        </div>
                    </fieldset>
                ))}
            </div>
        </aside>
    );
}

export default VillasFilters;