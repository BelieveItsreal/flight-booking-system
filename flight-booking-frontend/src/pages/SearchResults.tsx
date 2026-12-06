import type {Flight} from "../data/flights.ts";
import {Link, useNavigate, useSearchParams} from "react-router";
import {useEffect, useMemo, useReducer, useRef, useState} from "react";
import {parseSearchParams} from "../utils/searchParams.ts";
import {searchFlights} from "../api/flightApi.ts";
import {findAirport} from "../data/airports.ts";
import SearchSummaryBar from "../components/results/SearchSummaryBar.tsx";
import FlightCard from "../components/results/FlightCard.tsx";
import { loadSearch, type CabinClass } from "../store/searchSlice.ts";
import { sortFlights, type SortKey } from "../utils/sortFlights.ts";
import SortTabs from "../components/results/SortTabs.tsx";
import {DEFAULT_FILTERS, filterFlights, type FlightFilters, getVisibleCabins} from "../utils/flightFilters.ts";
import FiltersSidebar from "../components/results/FiltersSidebar.tsx";
import {INITIAL_VIEW, resultsReducer} from "../utils/resultsView.ts";
import {PAGE_SIZE} from "../utils/pagination.ts";
import Pagination from "../components/results/Pagination.tsx";
import {useAppDispatch} from "../store/hooks.ts";
import {startBooking} from "../store/bookingSlice.ts";

interface SearchResult{
    key: string,
    flights: Flight[]
}
const NO_FLIGHTS: Flight[]= []
function SearchResults(){
    const [searchParams] = useSearchParams()
    const searchKey = searchParams.toString()
    const search = useMemo(() => parseSearchParams(searchParams), [searchParams])
    const  [result, setResult] = useState<SearchResult | null>(null)
    const [view, dispatch] = useReducer(resultsReducer, INITIAL_VIEW)
    const resultsRef = useRef<HTMLElement>(null)
    const navigate = useNavigate()
    const appDispatch = useAppDispatch()
    useEffect(() => {
        if (!search) return
        let ignore = false
        searchFlights(search).then((flights) => {
            if (!ignore) setResult({key: searchKey, flights})
        })
        return () => {
            ignore = true
        }
    }, [search, searchKey])

    // The URL is the source of truth; copy it into Redux so Home and Modify Search show the same search
    useEffect(() => {
        if (search) appDispatch(loadSearch(search))
    }, [search, appDispatch])

    const isLoading = search !== null && result?.key !== searchKey
    const flights = isLoading ? NO_FLIGHTS : (result?.flights ?? NO_FLIGHTS)
    const searchCabin = search?.cabinClass ?? 'Economy'

    const results = useMemo(() => {
        const visibleCabins = getVisibleCabins(view.filters)
        // Sort and label prices by the searched class, unless the Seat Class filter hides it
        const priceCabin = visibleCabins.includes(searchCabin) ? searchCabin : visibleCabins[0]
        const filtered = filterFlights(flights, view.filters, priceCabin)
        const sorted = sortFlights(filtered, view.sortKey, priceCabin)
        const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
        const page = Math.min(view.page, totalPages)   // a new search may have fewer pages than the one we're on
        return {
            visibleCabins,
            priceCabin,
            filtered,
            page,
            totalPages,
            pageFlights: sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
        }
    }, [flights, view, searchCabin])

    if (!search){
        return(
            <div className="min-h-[calc(100vh-4rem)] bg-page py-16">
                <div className="wrapper text-center">
                    <h1 className="text-xl font-semibold text-ink">Your search result is incomplete</h1>
                    <p className="mt-2 text-muted">Please choose where you're flying from and to.</p>
                    <Link to="/" className="mt-4 inline-block font-medium text-accent hover:underline">
                        ← Back to search
                    </Link>
                </div>
            </div>
        )
    }

    const fromCity = findAirport(search.from)?.city ?? search.from
    const toCity = findAirport(search.to)?.city ?? search.to
    const handleBook = (flight: Flight, cabin: CabinClass) => {
        appDispatch(startBooking({
            flight,
            cabin,
            travellers: { adults: search.adults, children: search.children, infants: search.infants },
            departureDate: search.departure,
            searchQuery: searchKey,
        }))
        navigate('/booking')
    }

    const scrollToResults = () => {
        const section = resultsRef.current
        if (section && section.getBoundingClientRect().top < 80) section.scrollIntoView({ block: 'start' })
    }
    const changeFilters = (filters: FlightFilters) => {
        dispatch({ type: 'setFilters', filters })
        scrollToResults()
    }
    const changeSort = (sortKey: SortKey) => {
        dispatch({ type: 'setSort', sortKey})
        scrollToResults()
    }
    const changePage = (page: number) => {
        dispatch({ type: 'setPage', page})
        scrollToResults()
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-page py-6">
            <div className="wrapper space-y-5">
                <h1 className="sr-only">
                    Flights from {fromCity} to {toCity}
                </h1>
                <SearchSummaryBar search={search}/>
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[290px_1fr]">
                    <aside aria-label="Filters">
                        <FiltersSidebar flights={flights} filters={view.filters} onChange={changeFilters} />
                    </aside>
                    {/* scroll-mt-20 stops scrollIntoView from hiding the top under the sticky navbar */}
                    <section ref={resultsRef} aria-label="Flight results" aria-busy={isLoading} className="scroll-mt-20">
                        {isLoading ? (
                            <p className="text-muted">Searching flights…</p>
                        ) : flights.length === 0 ? (
                            // Shown inside the layout, so the summary bar and Modify Search stay available
                            <p className="rounded-xl bg-surface p-6 text-center text-muted shadow-card">
                                No flights found for this route. Try a different date or city.
                            </p>
                        ) : results.filtered.length === 0 ? (
                            <div className="rounded-xl bg-surface p-8 text-center shadow-card">
                                <p className="font-semibold text-ink">No flights match your filters</p>
                                <p className="mt-1 text-sm text-muted">Try removing a filter or widening the price range.</p>
                                <button
                                    type="button"
                                    onClick={() => changeFilters(DEFAULT_FILTERS)}
                                    className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-light"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        ) : (
                            <>
                                <SortTabs flights={results.filtered} cabin={results.priceCabin} value={view.sortKey} onChange={changeSort} />
                                <ul className="mt-4 space-y-4">
                                    {results.pageFlights.map((flight) => (
                                        <li key={flight.id}>
                                            <FlightCard
                                                flight={flight}
                                                defaultCabin={search.cabinClass}
                                                visibleCabins={results.visibleCabins}
                                                onBook={handleBook}
                                            />
                                        </li>
                                    ))}
                                </ul>
                                <Pagination page={results.page} totalPages={results.totalPages} onChange={changePage} />
                            </>
                        )}
                    </section>
                </div>
            </div>
        </div>
    )
}
export default SearchResults