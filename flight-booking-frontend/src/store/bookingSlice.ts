import type {Flight} from "../data/flights.ts";
import type {CabinClass, Travellers} from "./searchSlice.ts";
import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

export const HOLD_DURATION_MS = 10 * 60 * 1000 // seat is held for 10 minutes
const STORAGE_KEY = 'skybook.booking'
export type TravellerCount = Omit<Travellers, 'cabinClass'>
export interface PassengerDetails{
    fullName: string
    email: string
    phone: string
    passportNumber: string
}
export interface BookingState{
    flight: Flight | null
    cabin: CabinClass
    travellers: TravellerCount
    departureDate: string | null
    searchQuery: string | null
    holdExpiresAt: number | null
    passenger: PassengerDetails
}
const EMPTY_PASSENGER: PassengerDetails = {
    fullName: '',
    email: '',
    phone: '',
    passportNumber: '',
}
const EMPTY_BOOKING: BookingState = {
    flight: null,
    cabin: 'Economy',
    travellers: { adults:1, children:0, infants:0 },
    departureDate: null,
    searchQuery: null,
    holdExpiresAt: null,
    passenger: EMPTY_PASSENGER,
}
interface StartBookingPayload {
    flight: Flight
    cabin: CabinClass
    travellers: TravellerCount
    departureDate: string
    searchQuery: string
}
function loadSavedBooking(): BookingState{
    try {
        const saved = sessionStorage.getItem(STORAGE_KEY)
        return saved ? { ...EMPTY_BOOKING, ...JSON.parse(saved)} : EMPTY_BOOKING
    } catch {
        return EMPTY_BOOKING
    }
}
export function saveBooking(state: BookingState){
    try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    }catch { /* empty */ }
}
const bookingSlice = createSlice({
    name: 'booking',
    initialState: loadSavedBooking,
    reducers: {
        startBooking: {
            reducer(state, action: PayloadAction<StartBookingPayload & { holdExpiresAt: number}>){
                const{ flight, cabin, travellers, departureDate, searchQuery, holdExpiresAt } = action.payload
                state.flight = flight
                state.cabin = cabin
                state.travellers = travellers
                state.departureDate = departureDate
                state.searchQuery = searchQuery
                state.holdExpiresAt = holdExpiresAt
            },
            prepare(payload: StartBookingPayload){
                return { payload: { ...payload, holdExpiresAt: Date.now() + HOLD_DURATION_MS} }
            },
        },
        setCabin(state, action: PayloadAction<CabinClass>){
            state.cabin = action.payload
        },
        updatePassengerDetails(state, action: PayloadAction<Partial<PassengerDetails>>){
            Object.assign(state.passenger, action.payload)
        },
        clearBooking(){
            return EMPTY_BOOKING
        },
    },
})
export const { startBooking, setCabin, updatePassengerDetails, clearBooking} = bookingSlice.actions
export default bookingSlice.reducer