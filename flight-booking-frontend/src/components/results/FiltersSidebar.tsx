import { AIRLINE_LIST } from '../../data/airlines.ts'
import type { Flight } from '../../data/flights.ts'
import type { CabinClass } from '../../store/searchSlice.ts'
import {DEFAULT_FILTERS, toggleValue, type FlightFilters, hasActiveFilters} from '../../utils/flightFilters.ts'
import Checkbox from './Checkbox.tsx'
import FilterSection from './FilterSection.tsx'
import PriceRangeSlider from './PriceRangeSlider.tsx'
import TimeSlotChips from "./TimeSlotChips.tsx";

const STOP_OPTIONS = [
    { value: 0, label: 'Non-stop' },
    { value: 1, label: '1 Stop' },
]

const CABINS: CabinClass[] = ['Economy', 'Business']

interface FiltersSidebarProps {
    flights: Flight[]                            // used for the counts, e.g. "Non-stop (31)"
    filters: FlightFilters
    onChange: (filters: FlightFilters) => void
}

function FiltersSidebar({ flights, filters, onChange }: FiltersSidebarProps) {
    // Change one group and keep the others as they are
    const update = (changes: Partial<FlightFilters>) => onChange({ ...filters, ...changes })

    const hasFilters = hasActiveFilters(filters)
    const countStops = (stops: number) => flights.filter((flight) => flight.stops === stops).length

    return (
        // divide-y draws the gray line between the header and each section; ring-1 draws the outer outline
        <div className="divide-y divide-line rounded-xl bg-surface shadow-card ring-1 ring-line">
            <div className="flex items-center justify-between px-5 py-4">
                <h2 className="text-xl font-semibold text-ink">Filters</h2>
                <button
                    type="button"
                    onClick={() => onChange(DEFAULT_FILTERS)}
                    disabled={!hasFilters}
                    className="text-[15px] font-medium text-accent transition-opacity enabled:hover:underline
                    disabled:cursor-default disabled:opacity-50"
                >
                    Reset
                </button>
            </div>

            <FilterSection title="Stops">
                {STOP_OPTIONS.map((option) => (
                    <Checkbox
                        key={option.value}
                        label={option.label}
                        count={countStops(option.value)}
                        checked={filters.stops.includes(option.value)}
                        onToggle={() => update({ stops: toggleValue(filters.stops, option.value) })}
                    />
                ))}
            </FilterSection>

            <FilterSection title="Price Range">
                <PriceRangeSlider value={filters.price} onChange={(price) => update({ price })}/>
            </FilterSection>

            <FilterSection title="Departure Time Slots">
                <TimeSlotChips value={filters.timeSlots} onChange={(timeSlots) => update({ timeSlots })}/>
            </FilterSection>

            <FilterSection title="Airlines">
                <div className="grid grid-cols-2 gap-x-4">
                    {AIRLINE_LIST.map((airline) => (
                        <Checkbox
                            key={airline.code}
                            label={airline.name}
                            checked={filters.airlines.includes(airline.code)}
                            onToggle={() => update({ airlines: toggleValue(filters.airlines, airline.code) })}
                        />
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Seat Class">
                <div className="grid grid-cols-2 gap-x-4">
                    {CABINS.map((cabin) => (
                        <Checkbox
                            key={cabin}
                            label={cabin}
                            checked={filters.cabins.includes(cabin)}
                            onToggle={() => update({ cabins: toggleValue(filters.cabins, cabin) })}
                        />
                    ))}
                </div>
            </FilterSection>
        </div>
    )
}

export default FiltersSidebar
