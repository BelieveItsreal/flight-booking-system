import {TIME_SLOTS, type TimeSlot, toggleValue} from "../../utils/flightFilters.ts";
import {type LucideIcon, Moon, Sun, Sunrise} from "lucide-react";

const ICONS: Record<TimeSlot, LucideIcon> = {
    morning: Sunrise,
    afternoon: Sun,
    evening: Moon,
}
interface TimeSlotChipsProps{
    value: TimeSlot[]
    onChange: (value: TimeSlot[]) => void
}
function TimeSlotChips( {value, onChange}: TimeSlotChipsProps){
    return(
        <div className="flex flex-wrap gap-1.5">
            {TIME_SLOTS.map((slot)=> {
                const Icon = ICONS[slot.id]
                const isOn = value.includes(slot.id)
                return(
                    <button
                        key={slot.id}
                        type="button"
                        aria-pressed={isOn}
                        title={slot.hint}
                        onClick={() => onChange(toggleValue(value, slot.id))}
                        className={`inline-flex items-center gap-1 rounded-md px-1.5 py-1.5 text-xs ring-1 transition-colors ${
                            isOn
                                ? 'bg-primary/10 text-primary ring-primary'
                                : 'bg-subtle text-ink ring-line hover:ring-primary/40'
                        }`}
                    >
                        <Icon aria-hidden="true" className="size-3" />
                        {slot.label}
                    </button>
                )
            })
            }
        </div>
    )
}
export default TimeSlotChips