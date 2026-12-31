"use client"

import { useState } from "react"
import type { Product } from "@/types/product"

type ProductFormProps = {
    product?: Product
    onSubmit: (product: Product) => void
}

export default function ProductForm({ product, onSubmit }: ProductFormProps) {

    const [formData, setFormData] = useState({
        title: product?.title || "",
        description: product?.description || "",
        category: product?.category || "",
        price: product?.price?.toString() || "",
        stock: product?.stock?.toString() || "",
        sku: product?.sku || "",
        imageUrl: product?.imageUrl || "",
    })

    const [errors, setErrors] = useState<Record<string, string>>({})

    const inputStyle =
        "w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"

    // Handle input changes
    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = e.target

        setFormData({ ...formData, [name]: value })
        setErrors({ ...errors, [name]: "" })
    }

    // Validate and submit form
    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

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

        if (
            !formData.price ||
            !Number.isFinite(Number(formData.price)) ||
            Number(formData.price) <= 0
        ) {
            newErrors.price = "Enter a valid price greater than 0"
        }

        if (
            formData.stock === "" ||
            !Number.isInteger(Number(formData.stock)) ||
            Number(formData.stock) < 0
        ) {
            newErrors.stock = "Enter a valid whole number (0 or more)"
        }

        if (!formData.sku.trim()) {
            newErrors.sku = "SKU is required"
        }

        if (!formData.imageUrl.trim()) {
            newErrors.imageUrl = "Image URL is required"
        }

        setErrors(newErrors)

        if (Object.keys(newErrors).length > 0) {
            return
        }

        const stock = Number(formData.stock)

        const newProduct: Product = {
            id: product?.id ?? Date.now(),
            title: formData.title.trim(),
            description: formData.description.trim(),
            category: formData.category.trim(),
            price: Number(formData.price),
            stock,
            sku: formData.sku.trim(),
            imageUrl: formData.imageUrl.trim(),
            status:
                stock === 0
                    ? "Out of Stock"
                    : stock <= 10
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
                    placeholder="Enter product name"
                    value={formData.title}
                    onChange={handleChange}
                    className={inputStyle}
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
                    rows={4}
                    placeholder="Enter description"
                    value={formData.description}
                    onChange={handleChange}
                    className={inputStyle}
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
                    placeholder="Enter category"
                    value={formData.category}
                    onChange={handleChange}
                    className={inputStyle}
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
                    step="0.01"
                    placeholder="Enter price"
                    value={formData.price}
                    onChange={handleChange}
                    className={inputStyle}
                />

                {errors.price && (
                    <p className="mt-1 text-xs text-red-500">
                        {errors.price}
                    </p>
                )}
            </div>

            {/* Stock */}
            <div>
                <label className="mb-2 block text-sm font-medium text-dark">
                    Stock Quantity
                </label>

                <input
                    name="stock"
                    type="number"
                    step="1"
                    placeholder="Enter stock quantity"
                    value={formData.stock}
                    onChange={handleChange}
                    className={inputStyle}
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
                    placeholder="Enter SKU"
                    value={formData.sku}
                    onChange={handleChange}
                    className={inputStyle}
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
                    type="text"
                    placeholder="Enter image URL"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    className={inputStyle}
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