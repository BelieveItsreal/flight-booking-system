import {Check} from "lucide-react";

interface CheckboxProps {
    label: string
    checked: boolean
    onToggle: () => void
    count?: number
}
function Checkbox( {label, checked, onToggle, count}: CheckboxProps){
    return(
        <label className="group flex cursor-pointer items-center gap-3 py-1 text-[15px] text-ink">
            <span className="grid shrink-0 place-items-center">
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={onToggle}
                    className={`col-start-1 row-start-1 size-5 cursor-pointer appearance-none rounded border-2
                    transition-colors group-hover:border-primary
                    ${checked ? "border-primary bg-primary" : "border-disabled bg-surface"}`}
                />
                <Check
                    aria-hidden="true"
                    strokeWidth={3}
                    className={`pointer-events-none col-start-1 row-start-1 size-3.5 text-white
                    transition-opacity ${checked ? "opacity-100" : "opacity-0"}`}
                />
            </span>
            <span>
                {label}
                {count !== undefined && <span className="text-muted"> ({count})</span>}
            </span>
        </label>
    )
}

export default Checkbox