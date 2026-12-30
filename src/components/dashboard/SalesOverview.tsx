import type { SalesChartItem } from "@/types/cart"
import { formatCurrency } from "@/lib/utils"

type SalesOverviewProps = {
    sales: SalesChartItem[]
}

export default function SalesOverview({ sales, }: SalesOverviewProps) {
    // Find the highest sales amount
    const maxSales = Math.max( //math.max - finds highest number
        ...sales.map((item) => item.amount), // map-goes through every sales record and extract its amt
        //... - passes each array value separately
        1 //to make sure the maximum value is never zero when there is no zero data
    )

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6">
            {/* Chart heading */}
            <div className="mb-6">
                <h2 className="font-heading text-xl font-semibold text-dark">
                    Sales Overview
                </h2>

                <p className="mt-1 text-sm text-grey">
                    Overview of store sales
                </p>
            </div>

            {/* Chart */}
            {sales.length === 0 ? (
                <p className="py-10 text-center text-grey">
                    No sales data available.
                </p>
            ) : (

                <div className="mt-4 overflow-x-auto pb-6">
                    <div className="flex h-64 min-w-130 items-end justify-between gap-3 border-b border-gray-200 px-2">
                        {sales.map((item) => {//it loops through every sales record and create one bar for each record
                            // Calculate bar height
                            const height = (item.amount / maxSales) * 100 // it calculates the height of each bar based on its sale amount

                            return (
                                <div
                                    key={item.label}
                                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                                >
                                    <span className="text-xs text-grey">
                                        {formatCurrency(item.amount)}
                                    </span>

                                    <div
                                        style={{ height: `${height}%` }}
                                        className="w-full max-w-12 rounded-t-md bg-primary"
                                    />

                                    <span className="mt-2 whitespace-nowrap text-xs text-grey">
                                        {item.label}
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </div>
            )}
        </div>
    )
}