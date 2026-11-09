import {DEFAULT_FILTERS, type FlightFilters} from "./flightFilters.ts";
import type {SortKey} from "./sortFlights.ts";

export interface ResultsView{
    filters: FlightFilters
    sortKey: SortKey
    page: number
}
export type ResultsAction =
    | { type: 'setFilters'; filters: FlightFilters }
    | { type: 'setSort'; sortKey: SortKey }
    | { type: 'setPage'; page: number}
export const INITIAL_VIEW: ResultsView = { filters: DEFAULT_FILTERS, sortKey: 'cheapest', page: 1}
export function resultsReducer(state: ResultsView, action: ResultsAction): ResultsView{
    switch (action.type){
        case "setFilters":
            return { ...state, filters: action.filters, page: 1 }
        case "setSort":
            return { ...state, sortKey: action.sortKey, page: 1 }
        case "setPage":
            return { ...state, page: action.page }
    }
}