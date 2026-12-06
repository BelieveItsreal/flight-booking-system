import {useAppSelector} from "../store/hooks.ts";
import {Link} from "react-router";
import {formatINR} from "../utils/currency.ts";
import {formatTravellers} from "../utils/travellers.ts";

function Booking(){
    const { flight, cabin, travellers, departureDate, searchQuery } = useAppSelector((state) => state.booking)
    if (!flight){
        return(
            <div className="min-h-[calc(100vh-4rem)] bg-page py-16">
                <div className="wrapper text-center">
                    <h1 className="text-xl font-semibold text-ink">No Flight</h1>
                    <p className="mt-2 text-muted">Pick a flight to start a booking</p>
                    <Link to="/" className="mt-4 inline-block font-medium text-accent hover:underline">
                        ← Search flights
                    </Link>
                </div>
            </div>
        )
    }
    const backToResult = searchQuery ? `/search?${searchQuery}` : '/'
    return (
        <div className="min-h-[calc(100vh-4rem)] bg-page py-6">
            <div className="wrapper space-y-5">
                <h1 className="text-xl font-semibold text-ink">Passenger Details</h1>
                <p className="rounded-xl bg-surface p-6 text-ink shadow-card">
                    {flight.flightNumber} · {flight.from} → {flight.to} · {departureDate} ·{' '}
                    {formatTravellers({ ...travellers, cabinClass: cabin })} · {formatINR(flight.fares[cabin].price)}
                </p>
                <Link to={backToResult} className = "inline-block font-medium text-accent hover:underline">
                    ← Back to results
                </Link>
            </div>
        </div>
    )
}
export default Booking