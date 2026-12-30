import { ChevronRight, ChevronLeft } from "lucide-react"
type ProductPaginationProps = {
    currentPage: number
    totalPages: number
    startIndex: number
    productsPerPage: number
    totalProducts: number
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>
}

export default function ProductPagination({
    currentPage,
    totalPages,
    startIndex,
    productsPerPage,
    totalProducts,
    setCurrentPage,
}: ProductPaginationProps) {
    return (
        <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 px-4 py-4 sm:flex-row">
            <p className="text-sm text-grey">
                {startIndex + 1}-
                {Math.min(startIndex + productsPerPage, totalProducts)}
                {" "}of {totalProducts}
            </p>

            <div className="flex items-center gap-2">

                <button
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                    disabled={currentPage === 1}
                    className="rounded-lg border border-gray-200 px-1 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <ChevronLeft />
                </button>

                <span className="text-sm text-dark">
                    {currentPage} / {totalPages}
                </span>

                <button
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                    disabled={currentPage === totalPages}
                    className="rounded-lg border border-gray-200 px-1 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <ChevronRight />
                </button>
            </div>
        </div>
    )
}
