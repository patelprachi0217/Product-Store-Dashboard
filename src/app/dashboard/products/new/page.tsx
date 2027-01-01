"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import ProductForm from "@/components/products/ProductForm"
import { useProducts } from "@/context/ProductContext"
import type { Product } from "@/types/product"
import { MoveLeft } from "lucide-react"

export default function NewProductPage() {
    const { addProduct } = useProducts()
    const router = useRouter()

    // Add new product
    function handleAddProduct(product: Product) {
        addProduct(product)
        toast.success("Product added successfully!")
        router.push("/dashboard/products")
    }

    return (
        <div className="space-y-6">

            {/* Page Heading */}
            <div>
                <Link
                    href="/dashboard/products"
                    className="inline-flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-primary"
                >
                    <MoveLeft size={16} />
                    Back to Products
                </Link>

                <h1 className="mt-3 text-2xl font-semibold text-dark">
                    Add New Product
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Enter the details to add a new product.
                </p>
            </div>

            {/* Product Form */}
            <div className="max-w-3xl rounded-xl border border-gray-200 bg-white p-6">
                <ProductForm onSubmit={handleAddProduct} />
            </div>
        </div>
    )
}