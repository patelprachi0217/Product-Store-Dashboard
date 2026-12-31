"use client"

import { createContext, useContext, useEffect, useState, type ReactNode, } from "react"

import type { Product } from "@/types/product"
import { mockProducts } from "@/lib/mock-data"

type ProductContextType = {
    products: Product[]
    loaded: boolean
    addProduct: (product: Product) => void
    updateProduct: (product: Product) => void
    deleteProduct: (id: number) => void
}

const ProductContext = createContext<ProductContextType | undefined>(
    undefined
)

export function ProductProvider({ children }: { children: ReactNode }) {

    const [products, setProducts] = useState<Product[]>(mockProducts)
    const [loaded, setLoaded] = useState(false)

    // Load products from Local Storage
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

    // Add product
    function addProduct(product: Product) {
        setProducts((prev) => [...prev, product])
    }

    // Update product
    function updateProduct(updatedProduct: Product) {
        setProducts((prev) =>
            prev.map((product) =>
                product.id === updatedProduct.id
                    ? updatedProduct
                    : product
            )
        )
    }

    // Delete product
    function deleteProduct(id: number) {
        setProducts((prev) =>
            prev.filter((product) => product.id !== id)
        )
    }

    return (
        <ProductContext.Provider
            value={{ products, loaded, addProduct, updateProduct, deleteProduct, }}
        >
            {children}
        </ProductContext.Provider>
    )
}

export function useProducts() {
    const context = useContext(ProductContext)

    if (!context) {
        throw new Error("useProducts must be used inside ProductProvider")
    }

    return context
}
