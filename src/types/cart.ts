export type CartProduct = {
    id: number
    title: string
    price: number
    quantity: number
    total: number
    discountedTotal: number
    thumbnail: string
}

export type Cart = {
    id: number
    products: CartProduct[]
    total: number
    discountedTotal: number
    userId: number
    totalProducts: number
    totalQuantity: number
}

export type CartResponse = {
    carts: Cart[]
    total: number
    skip: number
    limit: number
}

// Dashboard representation of a cart
export type DashboardOrder = {
    id: number
    customer: string
    email: string
    date: null
    amount: number
    status: "Cart Sample"
}

// Data used for the sales chart
export type SalesChartItem = {
    label: string
    amount: number
}

// Top-selling product information
export type TopSellingProduct = {
    id: number
    title: string
    imageUrl: string
    quantitySold: number
    revenue: number
}