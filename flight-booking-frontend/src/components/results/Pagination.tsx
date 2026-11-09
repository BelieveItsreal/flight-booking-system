import {getPageItems} from "../../utils/pagination.ts";

interface PaginationProps{
    page: number
    totalPages: number
    onChange: (page: number) => void
}
const arrowClass =
    'px-3 py-2 text-[15px] font-medium text-ink transition-colors enabled:hover:text-primary disabled:cursor-default disabled:text-disabled'
function Pagination({ page, totalPages, onChange}: PaginationProps){
    if (totalPages <= 1) return null
    return (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-center gap-1">
            <button
                type="button"
                onClick={() => onChange(page - 1)}
                disabled={page === 1}
                aria-label="Previous page"
                className={arrowClass}
            >
                Prev
            </button>
            {getPageItems(page, totalPages).map((item, index) =>
                item === 'gap' ? (
                    <span key={`gap-${index}`} aria-hidden="true" className="px-2 text-[15px] text-ink">
                        …
                    </span>
                ) : (
                    <button
                        key={item}
                        type="button"
                        onClick={() => onChange(item)}
                        aria-label={`Page ${item}`}
                        aria-current={item === page ? 'page' : undefined}
                        className={`min-w-9 border-b-2 px-2 py-2 text-[15px] font-medium transition-colors ${
                            item === page ? 'border-primary text-primary' : 'border-transparent text-ink hover:text-primary'
                        }`}
                    >
                        {item}
                    </button>
                ),
            )}
            <button
                type="button"
                onClick={() => onChange(page + 1)}
                disabled={page === totalPages}
                aria-label="Next page"
                className={arrowClass}
            >
                Next
            </button>
        </nav>
    )
}
export default Pagination