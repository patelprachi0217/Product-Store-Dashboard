"use client"

import { useState } from "react"
import type { Product } from "@/types/product"

type ProductFormProps = {
    product?: Product
    onSubmit: (product: Product) => void
}

export default function ProductForm({ product, onSubmit, }: ProductFormProps) {

    // Form data
    const [formData, setFormData] = useState({
        title: product?.title || "",
        description: product?.description || "",
        category: product?.category || "",
        price: product?.price?.toString() || "",
        stock: product?.stock?.toString() || "",
        sku: product?.sku || "",
        imageUrl: product?.imageUrl || "",
    })

    // Validation errors
    const [errors, setErrors] = useState<Record<string, string>>({})

    // Handle input changes
    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }))
    }

    // Validate form fields
    function validateForm() {
        const newErrors: Record<string, string> = {}

        if (!formData.title.trim()) {
            newErrors.title = "Product name is required"
        }

        if (!formData.description.trim()) {
            newErrors.description = "Description is required"
        }

        if (!formData.category.trim()) {
            newErrors.category = "Category is required"
        }

        if (formData.price === "") {
            newErrors.price = "Price is required"
        } else if (
            !Number.isFinite(Number(formData.price)) ||
            Number(formData.price) <= 0
        ) {
            newErrors.price = "Price must be greater than 0"
        }

        if (formData.stock === "") {
            newErrors.stock = "Stock quantity is required"
        } else if (
            !Number.isInteger(Number(formData.stock)) ||
            Number(formData.stock) < 0
        ) {
            newErrors.stock = "Stock must be a whole number and cannot be negative"
        }

        if (!formData.sku.trim()) {
            newErrors.sku = "SKU is required"
        }

        if (!formData.imageUrl.trim()) {
            newErrors.imageUrl = "Image URL is required"
        } else {
            try {
                const url = new URL(formData.imageUrl)

                if (url.protocol !== "http:" && url.protocol !== "https:") {
                    newErrors.imageUrl = "Enter a valid image URL"
                }
            } catch {
                newErrors.imageUrl = "Enter a valid image URL"
            }
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    // Handle form submission
    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        if (!validateForm()) return

        const stockQuantity = Number(formData.stock)

        const newProduct: Product = {
            id: product?.id ?? Date.now(),
            title: formData.title.trim(),
            description: formData.description.trim(),
            category: formData.category.trim(),
            price: Number(formData.price),
            stock: stockQuantity,
            sku: formData.sku.trim(),
            imageUrl: formData.imageUrl.trim(),
            status:
                stockQuantity === 0
                    ? "Out of Stock"
                    : stockQuantity <= 10
                        ? "Low Stock"
                        : "In Stock",
        }

        onSubmit(newProduct)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {/* Product Name */}
            <div>
                <label className="mb-2 block text-sm font-medium text-dark">
                    Product Name
                </label>

                <input
                    name="title"
                    type="text"
                    placeholder="Enter product name"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
                />

                {errors.title && (
                    <p className="mt-1 text-xs text-red-500">
                        {errors.title}
                    </p>
                )}
            </div>

            {/* Description */}
            <div>
                <label className="mb-2 block text-sm font-medium text-dark">
                    Description
                </label>

                <textarea
                    name="description"
                    placeholder="Enter product description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
                />

                {errors.description && (
                    <p className="mt-1 text-xs text-red-500">
                        {errors.description}
                    </p>
                )}
            </div>

            {/* Category */}
            <div>
                <label className="mb-2 block text-sm font-medium text-dark">
                    Category
                </label>

                <input
                    name="category"
                    type="text"
                    placeholder="Enter product category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
                />

                {errors.category && (
                    <p className="mt-1 text-xs text-red-500">
                        {errors.category}
                    </p>
                )}
            </div>

            {/* Price */}
            <div>
                <label className="mb-2 block text-sm font-medium text-dark">
                    Price (₹)
                </label>

                <input
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Enter product price"
                    value={formData.price}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
                />

                {errors.price && (
                    <p className="mt-1 text-xs text-red-500">
                        {errors.price}
                    </p>
                )}
            </div>

            {/* Stock Quantity */}
            <div>
                <label className="mb-2 block text-sm font-medium text-dark">
                    Stock Quantity
                </label>

                <input
                    name="stock"
                    type="number"
                    min="0"
                    step="1"
                    placeholder="Enter stock quantity"
                    value={formData.stock}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
                />

                {errors.stock && (
                    <p className="mt-1 text-xs text-red-500">
                        {errors.stock}
                    </p>
                )}
            </div>

            {/* SKU */}
            <div>
                <label className="mb-2 block text-sm font-medium text-dark">
                    SKU
                </label>

                <input
                    name="sku"
                    type="text"
                    placeholder="Enter product SKU"
                    value={formData.sku}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
                />

                {errors.sku && (
                    <p className="mt-1 text-xs text-red-500">
                        {errors.sku}
                    </p>
                )}
            </div>

            {/* Image URL */}
            <div>
                <label className="mb-2 block text-sm font-medium text-dark">
                    Image URL
                </label>

                <input
                    name="imageUrl"
                    type="url"
                    placeholder="Enter product image URL"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
                />

                {errors.imageUrl && (
                    <p className="mt-1 text-xs text-red-500">
                        {errors.imageUrl}
                    </p>
                )}
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white hover:opacity-90"
            >
                {product ? "Update Product" : "Add Product"}
            </button>

        </form>
    )
}