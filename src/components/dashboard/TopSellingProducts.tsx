import type { TopSellingProduct } from "@/types/cart"
import { formatCurrency } from "@/lib/utils"

type TopSellingProductsProps = {
    products: TopSellingProduct[]
}

export default function TopSellingProducts({ products, }: TopSellingProductsProps) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="font-heading text-xl font-semibold text-dark">
                Top Selling Products
            </h2>

            <p className="mt-1 text-sm text-grey">
                Best performing products
            </p>

            <div className="mt-6 space-y-4">
                {products.length === 0 ? (
                    <p className="py-8 text-center text-grey">
                        No product data available.
                    </p>
                ) : (
                    products.map((product) => (
                        <div
                            key={product.id}
                            className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4"
                        >
                            <div className="flex items-center gap-3">
                                <img
                                    src={product.imageUrl}
                                    alt={product.title}
                                    className="h-12 w-12 rounded-lg object-cover"
                                />

                                <div>
                                    <h3 className="text-sm font-medium text-dark">
                                        {product.title}
                                    </h3>

                                    <p className="text-xs text-grey">
                                        {product.quantitySold} sold
                                    </p>
                                </div>
                            </div>

                            <p className="text-sm font-semibold text-dark">
                                {formatCurrency(product.revenue)}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}