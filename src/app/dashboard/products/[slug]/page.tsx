"use client"

import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { X, Pencil } from "lucide-react"
import { toast } from "react-toastify"
import { MoveLeft } from "lucide-react"

import { useProducts } from "@/context/ProductContext"
import ProductForm from "@/components/products/ProductForm"
import type { Product } from "@/types/product"

import { formatCurrency, formatCategory, getStatusColor, } from "@/lib/utils"

export default function ProductDetailsPage() {
    const params = useParams()
    const slug = params.slug as string
    const router = useRouter()

    const { products, loaded, updateProduct } = useProducts()

    const [isEditOpen, setIsEditOpen] = useState(false)

    // Get product ID from URL
    const productId = Number(slug.split("-")[0])

    // Find product using ID
    const product = products.find(
        (item) => item.id === productId
    )


    // Update product
    function handleUpdateProduct(updatedProduct: Product) {
        updateProduct(updatedProduct)

        toast.success("Product updated successfully!")

        setIsEditOpen(false)

        // Update URL with the new product name
        const newSlug = updatedProduct.title
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-")

        router.replace(
            `/dashboard/products/${updatedProduct.id}-${newSlug}`
        )
    }

    if (!loaded) {
        return <div className="p-6 text-grey">Loading product...</div>
    }

    if (!product) {
        return (
            <div className="space-y-4 p-6">
                <h1 className="text-2xl font-semibold text-dark">
                    Product Not Found
                </h1>

                <Link
                    href="/dashboard/products"
                    className="inline-flex items-center justify-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                    <MoveLeft size={16} />
                    Back to Products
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
                        className="inline-flex items-center justify-center gap-2 text-sm text-grey hover:text-primary"
                    >
                        <MoveLeft size={16} />
                        Back to Products
                    </Link>

                    <h1 className="mt-3 font-heading text-2xl font-semibold text-dark">
                        Product Details
                    </h1>

                    <p className="mt-1 text-sm text-grey">
                        View complete product information.
                    </p>
                </div>

                {/* Edit Button */}
                <button
                    onClick={() => setIsEditOpen(true)}
                    className="flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white hover:opacity-90"
                >
                    <Pencil size={16} />
                    Edit Product
                </button>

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
                            <p className="text-sm text-grey">Category</p>
                            <p className="mt-1 font-medium text-dark">
                                {formatCategory(product.category)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-grey">Price</p>
                            <p className="mt-1 font-semibold text-dark">
                                {formatCurrency(product.price)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-grey">Stock Quantity</p>
                            <p className="mt-1 font-medium text-dark">
                                {product.stock}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-grey">SKU</p>
                            <p className="mt-1 font-medium text-dark">
                                {product.sku}
                            </p>
                        </div>

                    </div>

                    {/* Product Status */}
                    <div>
                        <p className="mb-2 text-sm text-grey">Status</p>
                        <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(product.status)}`}
                        >
                            {product.status}
                        </span>
                    </div>

                </div>
            </div>

            {/* Edit Product Modal */}
            {isEditOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
                        {/* Modal Header */}
                        <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
                            <div>
                                <h2 className="text-xl font-semibold text-dark">
                                    Edit Product
                                </h2>

                                <p className="mt-1 text-sm text-grey">
                                    Update your product details.
                                </p>
                            </div>

                            <button
                                onClick={() => setIsEditOpen(false)}
                                className="rounded-lg p-2 text-grey hover:bg-gray-100 hover:text-dark"
                                aria-label="Close modal"
                            >
                                <X size={22} />
                            </button>

                        </div>

                        {/* Product Form */}
                        <ProductForm
                            product={product}
                            onSubmit={handleUpdateProduct}
                        />
                    </div>
                </div>
            )}
        </div>
    )
}