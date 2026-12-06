import {configureStore} from "@reduxjs/toolkit";
import searchReducer from './searchSlice.ts'
import bookingReducer, { saveBooking } from './bookingSlice.ts'

export const store = configureStore({
    reducer: {
        search: searchReducer,
        booking: bookingReducer,
    },
})
// Write to sessionStorage only when the booking slice actually changed, not on every search keystroke
let lastBooking = store.getState().booking
store.subscribe(() => {
    const { booking } = store.getState()
    if (booking !== lastBooking){
        lastBooking = booking
        saveBooking(booking)
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
