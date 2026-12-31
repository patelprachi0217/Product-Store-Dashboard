import Link from "next/link"
import { Pencil, Trash2 } from "lucide-react"
import type { Product } from "@/types/product"
import { formatCurrency, formatCategory, getStatusColor } from "@/lib/utils"

type ProductTableProps = {
    products: Product[]
    loading: boolean
    onDelete: (id: number) => void
    onEdit: (product: Product) => void
}

export default function ProductTable({
    products,
    loading,
    onDelete,
    onEdit,
}: ProductTableProps) {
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
                        <th className="px-5 py-4 text-center">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={6} className="py-10 text-center text-grey">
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
                                        href={`/dashboard/products/${product.title
                                            .toLowerCase()
                                            .trim()
                                            .replace(/\s+/g, "-")}`}
                                        className="group flex items-center gap-3"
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

                                {/* Category */}
                                <td className="px-5 py-4 text-grey">
                                    {formatCategory(product.category)}
                                </td>

                                {/* Price */}
                                <td className="px-5 py-4 font-medium text-dark">
                                    {formatCurrency(product.price)}
                                </td>

                                {/* Stock */}
                                <td className="px-5 py-4 text-dark">
                                    {product.stock}
                                </td>

                                {/* Status */}
                                <td className="px-5 py-4">
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(product.status)}`}
                                    >
                                        {product.status}
                                    </span>
                                </td>

                                {/* Actions */}
                                <td className="px-5 py-4">
                                    <div className="flex items-center justify-center gap-3">

                                        {/* Edit Icon */}
                                        <button
                                            type="button"
                                            title="Edit Product"
                                            onClick={() => onEdit(product)}
                                            className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
                                        >
                                            <Pencil size={17} />
                                        </button>

                                        {/* Delete Icon */}
                                        <button
                                            type="button"
                                            title="Delete Product"
                                            onClick={() => {
                                                if (window.confirm("Are you sure you want to delete this product?")) {
                                                    onDelete(product.id)
                                                }
                                            }}
                                            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                                        >
                                            <Trash2 size={17} />
                                        </button>

                                    </div>
                                </td>

                            </tr>
                        ))
                    )}
                </tbody>

            </table>
        </div>
    )
}
