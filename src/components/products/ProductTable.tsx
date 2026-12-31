import Link from "next/link"
import type { Product } from "@/types/product"
import { formatCurrency, formatCategory, getStatusColor } from "@/lib/utils"

type ProductTableProps = {
    products: Product[]
    loading: boolean
}

export default function ProductTable({ products, loading }: ProductTableProps) {
    return (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full min-w-187.5 text-left text-sm">
                <thead className="border-b border-gray-200 bg-gray-50">
                    <tr>
                        <th className="px-5 py-4">Product</th>
                        <th className="px-5 py-4">Category</th>
                        <th className="px-5 py-4">Price</th>
                        <th className="px-5 py-4">Stock</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-4 py-3 text-left">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={5} className="py-10 text-center text-grey">
                                Loading products...
                            </td>
                        </tr>
                    ) : products.length === 0 ? (
                        <tr>
                            <td colSpan={6} className="py-12 text-center">
                                <h3 className="text-base font-semibold text-dark">
                                    No products found
                                </h3>

                                <p className="mt-1 text-sm text-grey">
                                    Try changing your search or filters.
                                </p>
                            </td>
                        </tr>
                    ) : (
                        products.map((product) => (
                            <tr key={product.id} className="border-b border-gray-100">
                                {/* Product */}
                                <td className="px-5 py-4">
                                    <Link
                                        href={`/dashboard/products/${product.id}`}
                                        className="flex items-center gap-3 group"
                                    >
                                        <img
                                            src={product.imageUrl}
                                            alt={product.title}
                                            className="h-12 w-12 rounded-lg object-cover"
                                        />

                                        <span className="font-medium text-dark group-hover:text-primary">
                                            {product.title}
                                        </span>
                                    </Link>
                                </td>

                                <td className="px-5 py-4 text-grey">
                                    {formatCategory(product.category)}
                                </td>

                                <td className="px-5 py-4 font-medium text-dark">
                                    {formatCurrency(product.price)}
                                </td>

                                <td className="px-5 py-4 text-dark">
                                    {product.stock}
                                </td>

                                <td className="px-5 py-4">
                                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(product.status)}`}>
                                        {product.status}
                                    </span>
                                </td>

                                <td className="px-4 py-4">
                                    <Link
                                        href={`/dashboard/products/${product.id}/edit`}
                                        className="font-medium text-primary hover:underline"
                                    >
                                        Edit
                                    </Link>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    )
}
