import type {AirlineCode} from "../data/airlines.ts";
import type {CabinClass} from "../store/searchSlice.ts";
import type {Flight} from "../data/flights.ts";

export const PRICE_MIN = 2000
export const PRICE_MAX = 15000
export const PRICE_STEP = 100
export type PriceRange = [min: number, max: number]
export type TimeSlot = 'morning' | 'afternoon' | 'evening'
export const ALL_CABINS: CabinClass[] = ["Economy", "Business"]

export const getVisibleCabins = (filters: FlightFilters): CabinClass[] =>
    filters.cabins.length > 0 ? filters.cabins : ALL_CABINS

export const TIME_SLOTS: { id: TimeSlot; label: string; hint: string}[] = [
    { id: 'morning', label: 'Morning', hint: 'Before 12 PM' },
    { id: 'afternoon', label: 'Afternoon', hint: '12 PM - 5 PM' },
    { id: 'evening', label: 'Evening', hint: 'After 5 PM' },
]

export function getTimeSlot(time: string): TimeSlot{
    const hour = Number(time.slice(0, 2))
    if (hour < 12) return 'morning'
    if (hour < 17) return 'afternoon'
    return 'evening'
}

export interface FlightFilters{
    stops: number[]
    price: PriceRange
    timeSlots: TimeSlot[]
    airlines: AirlineCode[]
    cabins: CabinClass[]
}

export const DEFAULT_FILTERS: FlightFilters = {
    stops: [],
    price: [PRICE_MIN, PRICE_MAX],
    timeSlots: [],
    airlines: [],
    cabins: []
}

export function hasActiveFilters(filters: FlightFilters): boolean{
    return (
        filters.stops.length > 0 ||
        filters.timeSlots.length > 0 ||
        filters.airlines.length > 0 ||
        filters.cabins.length > 0 ||
        filters.price[0] !== PRICE_MIN ||
        filters.price[1] !== PRICE_MAX
    )
}

export function toggleValue<T>(list: T[], value: T): T[]{
    return list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]
}

export function allows<T>(list: T[], value: T): boolean{
    return list.length === 0 || list.includes(value)
}

export function filterFlights(flights: Flight[], filters: FlightFilters, priceCabin: CabinClass): Flight[]{
    const [minPrice, maxPrice] = filters.price
    return flights.filter(
        (flight) =>
            allows(filters.stops, flight.stops) &&
            allows(filters.airlines, flight.airline) &&
            allows(filters.timeSlots, getTimeSlot(flight.departureTime)) &&
            // The slider filters the same price the sort tabs use (the searched class, or the ticked one)
            flight.fares[priceCabin].price >= minPrice &&
            flight.fares[priceCabin].price <= maxPrice,
    )
}
