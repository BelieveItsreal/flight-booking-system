import type {ReactNode} from "react";

interface FilterSectionProps {
    title: string
    children: ReactNode
}
function FilterSection({ title, children }: FilterSectionProps) {
    return (
        <div className="px-5 py-4">
            <fieldset>
                <legend className="mb-2 text-[15px] font-semibold text-ink">{title}</legend>
                {children}
            </fieldset>
        </div>
    )
}
export default FilterSection
