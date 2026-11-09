import {PRICE_MAX, PRICE_MIN, PRICE_STEP, type PriceRange} from "../../utils/flightFilters.ts";
import {formatINR} from "../../utils/currency.ts";

interface PriceRangeSliderProps{
    value: PriceRange
    onChange: (value: PriceRange) => void
}

const toPercent = (price: number) => ((price - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100
function PriceRangeSlider( {value, onChange}: PriceRangeSliderProps){
    const [min, max] = value
    const minOnTop = min > (PRICE_MIN + PRICE_MAX) / 2
    return (
        <div>
            <div className="relative h-5">
                {/* Gray track, inset by half a thumb (10px) each side so it lines up with the thumb centres */}
                <div className="absolute inset-x-2.5 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-line">
                    {/* Orange part between the two thumbs */}
                    <div
                        className="absolute inset-y-0 rounded-full bg-accent"
                        style={{ left: `${toPercent(min)}%`, right: `${100 - toPercent(max)}%` }}
                    />
                </div>
                <input
                    type="range"
                    aria-label="Minimum price"
                    aria-valuetext={formatINR(min)}
                    min={PRICE_MIN}
                    max={PRICE_MAX}
                    step={PRICE_STEP}
                    value={min}
                    // The min thumb can't go past the max thumb (they always stay at least one step apart)
                    onChange={(event) => onChange([Math.min(Number(event.target.value), max - PRICE_STEP), max])}
                    className={`dual-range ${minOnTop ? 'z-20' : 'z-0'}`}
                />
                <input
                    type="range"
                    aria-label="Maximum price"
                    aria-valuetext={formatINR(max)}
                    min={PRICE_MIN}
                    max={PRICE_MAX}
                    step={PRICE_STEP}
                    value={max}
                    onChange={(event) => onChange([min, Math.max(Number(event.target.value), min + PRICE_STEP)])}
                    className="dual-range z-10"
                />
            </div>
            <div className="mt-2 flex justify-between text-[15px] text-ink">
                <span>{formatINR(min)}</span>
                <span>{formatINR(max)}</span>
            </div>
        </div>
    )
}
export default PriceRangeSlider
