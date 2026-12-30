import type { ProductStatus } from "@/types/product";

// Format price in Indian currency
export function formatCurrency(amount: number): string {
    return amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
    })
}

// Format category name
export function formatCategory(category: string): string {
    return category
        .split("-")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
}

// Get stock status color
export function getStatusColor(status: ProductStatus): string {
    if (status === "In Stock") return "text-green-600 bg-green-50"
    if (status === "Low Stock") return "text-orange-600 bg-orange-50"
    if (status === "Out of Stock") return "text-red-600 bg-red-50"

    return "text-gray-600 bg-gray-50"
}
