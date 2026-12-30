"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { getCategories } from "@/lib/api"
import { useProducts } from "@/context/ProductContext"

// Product Components
import ProductSearch from "@/components/products/ProductSearch"
import ProductCategoryFilter from "@/components/products/ProductCategoryFilter"
import ProductStatusFilter from "@/components/products/ProductStatusFilter"
import ProductSort from "@/components/products/ProductSort"
import ProductTable from "@/components/products/ProductTable"
import ProductPagination from "@/components/products/ProductPagination"

export default function ProductsPage() {
    const { products } = useProducts()
    const [search, setSearch] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("all")
    const [categories, setCategories] = useState<string[]>([])
    const [selectedStatus, setSelectedStatus] = useState("all")
    const [sortBy, setSortBy] = useState("default")
    const [currentPage, setCurrentPage] = useState(1)
    const productsPerPage = 10

    const [loading, setLoading] = useState(true)

    // Fetch products
    useEffect(() => {
        async function loadCategories() {
            try {
                const data = await getCategories()
                setCategories(data)
            } catch (error) {
                console.error("Failed to load categories:", error)
            } finally {
                setLoading(false)
            }
        }

        loadCategories()
    }, [])

    // Search products by name
    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.title
            .toLowerCase()
            .includes(search.toLowerCase())

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory

        const matchesStatus =
            selectedStatus === "all" ||
            product.status === selectedStatus

        return matchesSearch && matchesCategory && matchesStatus
    })

    // Sort filtered products
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortBy) {
            case "name-asc":
                return a.title.localeCompare(b.title)

            case "name-desc":
                return b.title.localeCompare(a.title)

            case "price-asc":
                return a.price - b.price

            case "price-desc":
                return b.price - a.price

            case "stock-asc":
                return a.stock - b.stock

            case "stock-desc":
                return b.stock - a.stock

            default:
                return 0
        }
    })

    // Calculate pagination
    const totalPages = Math.ceil(sortedProducts.length / productsPerPage)

    const startIndex = (currentPage - 1) * productsPerPage

    const paginatedProducts = sortedProducts.slice(
        startIndex,
        startIndex + productsPerPage
    )

    return (
        <div className="space-y-6 p-4 sm:p-6">

            {/* Page Heading */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="font-heading text-2xl font-semibold text-dark">
                        Products
                    </h1>

                    <p className="mt-1 text-sm text-grey">
                        Manage your store products
                    </p>
                </div>

                <Link
                    href="/dashboard/products/new"
                    className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white hover:opacity-90"
                >
                    + Add Product
                </Link>
            </div>

            {/* Search and Category Filter */}
            <div className="flex flex-col gap-4 sm:flex-row">

                <ProductSearch
                    search={search}
                    setSearch={setSearch}
                />

                <ProductCategoryFilter
                    categories={categories}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                />

                <ProductStatusFilter
                    selectedStatus={selectedStatus}
                    setSelectedStatus={setSelectedStatus}
                />

                <ProductSort
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                />

            </div>

            {/* Products Table */}
            <ProductTable
                products={paginatedProducts}
                loading={loading}
            />

            {/* Pagination */}
            {sortedProducts.length > 0 && (
                <ProductPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    startIndex={startIndex}
                    productsPerPage={productsPerPage}
                    totalProducts={sortedProducts.length}
                    setCurrentPage={setCurrentPage}
                />
            )}

        </div>
    )
}