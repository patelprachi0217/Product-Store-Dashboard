export type ProductStatus =
    | "In Stock"
    | "Low Stock"
    | "Out of Stock"

export type Product = {
    id: number
    title: string
    description: string
    category: string
    price: number
    stock: number
    sku: string
    imageUrl: string
    status: ProductStatus
}
