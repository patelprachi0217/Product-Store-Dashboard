"use client"

import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { toast } from "react-toastify"
import ProductForm from "@/components/products/ProductForm"
import { useProducts } from "@/context/ProductContext"
import type { Product } from "@/types/product"
import { MoveLeft } from "lucide-react"

export default function EditProductPage() {
    const params = useParams()
    const router = useRouter()

    const { products, updateProduct, loaded } = useProducts()
    const slug = params.slug as string

    // Find product using slug
    const product = products.find(
        (item) =>
            item.title
                .toLowerCase()
                .trim()
                .replace(/\s+/g, "-") === slug
    )

    // Update product
    function handleUpdateProduct(updatedProduct: Product) {
        updateProduct(updatedProduct)
        toast.success("Product updated successfully!")
        router.push("/dashboard/products")
    }

    // Loading state
    if (!loaded) {
        return <p className="p-6 text-grey">Loading product...</p>
    }

    // Product not found
    if (!product) {
        return (
            <div className="space-y-4 p-6">
                <h1 className="text-xl font-semibold text-dark">
                    Product not found
                </h1>

                <Link
                    href="/dashboard/products"
                    className="text-primary hover:underline"
                >
                    Back to Products
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-6 p-4 sm:p-6">
            {/* Page Heading */}
            <div>
                <Link
                    href="/dashboard/products"
                    className="inline-flex items-center justify-center gap-2 text-sm text-grey hover:text-primary"
                >
                    <MoveLeft size={16} />
                    Back to Products
                </Link>

                <h1 className="mt-3 font-heading text-2xl font-semibold text-dark">
                    Edit Product
                </h1>

                <p className="mt-1 text-sm text-grey">
                    Update your product details.
                </p>
            </div>

            {/* Product Form */}
            <div className="max-w-3xl rounded-xl border border-gray-200 bg-white p-6">
                <ProductForm
                    product={product}
                    onSubmit={handleUpdateProduct}
                />
            </div>

        </div>
    )
}
