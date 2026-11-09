export const PAGE_SIZE = 5
export type PageItem = number | 'gap'

export function getPageItems(current: number, total: number): PageItem[]{
    const pages = new Set([1, total, current - 1, current, current + 1])
    if (current <= 2) [2, 3].forEach((page) => pages.add(page))                    // near the start: 1 2 3
    if (current >= total - 1) [total - 2, total - 1].forEach((page) => pages.add(page)) // near the end
    const sorted = [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b)
    const items: PageItem[] = []
    sorted.forEach((page, index) => {
        if (index > 0) {
            const gap = page - sorted[index - 1]
            if (gap === 2) items.push(page - 1)     // only one page missing: show it rather than "…"
            else if (gap > 2) items.push('gap')
        }
        items.push(page)
    })
    return items
}