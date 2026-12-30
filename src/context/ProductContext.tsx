"use client"

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react"

import type { Product } from "@/types/product"
import { mockProducts } from "@/lib/mock-data"

type ProductContextType = {
    products: Product[]
    addProduct: (product: Product) => void
    updateProduct: (product: Product) => void
}

const ProductContext = createContext<ProductContextType | undefined>(
    undefined
)

export function ProductProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>(mockProducts)
    const [loaded, setLoaded] = useState(false)

    // Load saved products from Local Storage
    useEffect(() => {
        const savedProducts = localStorage.getItem("dashboard_products")

        if (savedProducts) {
            setProducts(JSON.parse(savedProducts))
        }

        setLoaded(true)
    }, [])

    // Save products to Local Storage
    useEffect(() => {
        if (loaded) {
            localStorage.setItem(
                "dashboard_products",
                JSON.stringify(products)
            )
        }
    }, [products, loaded])

    // Add new product
    function addProduct(product: Product) {
        setProducts((prev) => [...prev, product])
    }

    // Update existing product
    function updateProduct(updatedProduct: Product) {
        setProducts((prev) =>
            prev.map((product) =>
                product.id === updatedProduct.id
                    ? updatedProduct
                    : product
            )
        )
    }

    return (
        <ProductContext.Provider
            value={{
                products,
                addProduct,
                updateProduct,
            }}
        >
            {children}
        </ProductContext.Provider>
    )
}

// Custom hook to access product context
export function useProducts() {
    const context = useContext(ProductContext)

    if (!context) {
        throw new Error("useProducts must be used inside ProductProvider")
    }

    return context
}
