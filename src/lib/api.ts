import type { Product, ProductStatus } from "@/types/product"
import type {
    Cart,
    CartResponse,
    DashboardOrder,
    SalesChartItem,
    TopSellingProduct,
} from "@/types/cart"
import type { User, UserResponse } from "@/types/user"

import { mockProducts } from "@/lib/mock-data"

const API_URL = "https://dummyjson.com"

// Check product stock status
export function getProductStatus(stock: number): ProductStatus {
    if (stock === 0) return "Out of Stock"
    if (stock <= 10) return "Low Stock"
    return "In Stock"
}

// Reusable API function
async function fetchData<T>(url: string): Promise<T> {
    const response = await fetch(url, { cache: "no-store" })

    if (!response.ok) {
        throw new Error("Failed to fetch data")
    }

    return response.json()
}

// Get all products from mock data
export async function getProducts(): Promise<Product[]> {
    return mockProducts
}

// Get product categories from mock data
export async function getCategories(): Promise<string[]> {
    return [
        ...new Set(mockProducts.map((product) => product.category)),
    ]
}

// Get all carts
export async function getCarts(): Promise<Cart[]> {
    const data = await fetchData<CartResponse>(
        `${API_URL}/carts?limit=15`
    )

    return data.carts
}

// Get all users
export async function getUsers(): Promise<User[]> {
    const data = await fetchData<UserResponse>(
        `${API_URL}/users?limit=0`
    )

    return data.users
}

// Dashboard data
export type DashboardData = {
    totalProducts: number
    totalOrders: number
    totalRevenue: number
    lowStock: number
    orders: DashboardOrder[]
    sales: SalesChartItem[]
    topProducts: TopSellingProduct[]
}

// Get all dashboard information
export async function getDashboardData(): Promise<DashboardData> {
    const [products, carts, users] = await Promise.all([
        getProducts(),
        getCarts(),
        getUsers(),
    ])

    // Count low-stock products
    const lowStock = products.filter(
        (product) => product.status === "Low Stock"
    ).length

    // Prepare recent orders
    const orders: DashboardOrder[] = carts.map((cart) => {
        const user = users.find((user) => user.id === cart.userId)

        return {
            id: cart.id,
            customer: user
                ? `${user.firstName} ${user.lastName}`
                : "Unknown Customer",
            email: user?.email ?? "Not available",
            date: null,
            amount: cart.discountedTotal,
            status: "Cart Sample",
        }
    })

    // Calculate total cart value
    const totalRevenue = carts.reduce(
        (total, cart) => total + cart.discountedTotal,
        0
    )

    // Prepare chart data
    const sales = carts.slice(0, 7).map((cart) => ({
        label: `Cart ${cart.id}`,
        amount: cart.discountedTotal,
    }))

    // Find top-selling products
    const productMap = new Map<number, TopSellingProduct>()

    carts.forEach((cart) => {
        cart.products.forEach((item) => {
            const product = productMap.get(item.id)

            if (product) {
                product.quantitySold += item.quantity
                product.revenue += item.discountedTotal
            } else {
                productMap.set(item.id, {
                    id: item.id,
                    title: item.title,
                    imageUrl: item.thumbnail,
                    quantitySold: item.quantity,
                    revenue: item.discountedTotal,
                })
            }
        })
    })

    const topProducts = Array.from(productMap.values())
        .sort((a, b) => b.quantitySold - a.quantitySold)
        .slice(0, 5)

    return {
        totalProducts: products.length,
        totalOrders: carts.length,
        totalRevenue,
        lowStock,
        orders,
        sales,
        topProducts,
    }
}
