"use client"

import Link from "next/link"
import { useParams } from "next/navigation"

import { useProducts } from "@/context/ProductContext"
import {
    formatCurrency,
    formatCategory,
    getStatusColor,
} from "@/lib/utils"

export default function ProductDetailsPage() {
    const params = useParams()
    const slug = params.slug as string

    const { products, loaded } = useProducts()

    // Find product using slug
    const product = products.find(
        (item) =>
            item.title
                .toLowerCase()
                .trim()
                .replace(/\s+/g, "-") === slug
    )

    // Loading state
    if (!loaded) {
        return (
            <div className="p-6 text-grey">
                Loading product...
            </div>
        )
    }

    // Product not found
    if (!product) {
        return (
            <div className="space-y-4 p-6">
                <h1 className="text-2xl font-semibold text-dark">
                    Product Not Found
                </h1>

                <p className="text-sm text-grey">
                    The product you are looking for does not exist.
                </p>

                <Link
                    href="/dashboard/products"
                    className="inline-block text-sm font-medium text-primary hover:underline"
                >
                    ← Back to Products
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-6 p-4 sm:p-6">

            {/* Page Heading */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <Link
                        href="/dashboard/products"
                        className="text-sm text-grey hover:text-primary"
                    >
                        ← Back to Products
                    </Link>

                    <h1 className="mt-3 font-heading text-2xl font-semibold text-dark">
                        Product Details
                    </h1>

                    <p className="mt-1 text-sm text-grey">
                        View complete product information.
                    </p>
                </div>

                <Link
                    href={`/dashboard/products/${slug}/edit`}
                    className="rounded-lg bg-primary px-5 py-3 text-center text-sm font-medium text-white hover:opacity-90"
                >
                    Edit Product
                </Link>

            </div>

            {/* Product Information */}
            <div className="grid gap-6 rounded-xl border border-gray-200 bg-white p-6 md:grid-cols-2">

                {/* Product Image */}
                <div className="flex items-center justify-center rounded-lg bg-gray-50 p-6">
                    <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="h-64 w-full object-contain"
                    />
                </div>

                {/* Product Details */}
                <div className="space-y-5">

                    <div>
                        <h2 className="text-xl font-semibold text-dark">
                            {product.title}
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-grey">
                            {product.description}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-5">

                        <div>
                            <p className="text-sm text-grey">
                                Category
                            </p>

                            <p className="mt-1 font-medium text-dark">
                                {formatCategory(product.category)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-grey">
                                Price
                            </p>

                            <p className="mt-1 font-semibold text-dark">
                                {formatCurrency(product.price)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-grey">
                                Stock Quantity
                            </p>

                            <p className="mt-1 font-medium text-dark">
                                {product.stock}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-grey">
                                SKU
                            </p>

                            <p className="mt-1 font-medium text-dark">
                                {product.sku}
                            </p>
                        </div>

                    </div>

                    {/* Product Status */}
                    <div>
                        <p className="mb-2 text-sm text-grey">
                            Status
                        </p>

                        <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(product.status)}`}
                        >
                            {product.status}
                        </span>
                    </div>

                </div>
            </div>

        </div>
    )
}
