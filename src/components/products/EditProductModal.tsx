
"use client"

import { X } from "lucide-react"
import ProductForm from "@/components/products/ProductForm"
import type { Product } from "@/types/product"

type Props = {
    product: Product
    onClose: () => void
    onSubmit: (product: Product) => void
}

export default function EditProductModal({
    product,
    onClose,
    onSubmit,
}: Props) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={onClose}
        >
            <div
                className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-dark">
                            Edit Product
                        </h2>

                        <p className="mt-1 text-sm text-grey">
                            Update your product details.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-dark"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Product Form */}
                <ProductForm
                    product={product}
                    onSubmit={onSubmit}
                />
            </div>
        </div>
    )
}
