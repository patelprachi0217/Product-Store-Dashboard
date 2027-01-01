"use client"

import Link from "next/link"
import { useProducts } from "@/context/ProductContext"
import type { Product } from "@/types/product"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import EditProductModal from "@/components/products/EditProductModal"
import { useRouter, usePathname } from "next/navigation"
import { Plus } from "lucide-react"

// Product Components
import ProductSearch from "@/components/products/ProductSearch"
import ProductCategoryFilter from "@/components/products/ProductCategoryFilter"
import ProductStatusFilter from "@/components/products/ProductStatusFilter"
import ProductSort from "@/components/products/ProductSort"
import ProductTable from "@/components/products/ProductTable"
import ProductPagination from "@/components/products/ProductPagination"

export default function ProductsPage() {
    const { products, loaded, deleteProduct, updateProduct } = useProducts()

    const [search, setSearch] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("all")
    const [selectedStatus, setSelectedStatus] = useState("all")
    const [sortBy, setSortBy] = useState("default")
    const [currentPage, setCurrentPage] = useState(1)

    const productsPerPage = 10
    const [editingProduct, setEditingProduct] = useState<Product | null>(null)

    // Get unique categories (ignore uppercase and lowercase differences)
    const categories = products.reduce<string[]>((unique, product) => {
        const category = product.category.trim()

        const exists = unique.some(
            (item) => item.toLowerCase() === category.toLowerCase()
        )

        if (category && !exists) {
            unique.push(category)
        }

        return unique
    }, [])

    // Search and filter products
    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.title
            .toLowerCase()
            .includes(search.toLowerCase())

        const matchesCategory =
            selectedCategory === "all" ||
            product.category.trim().toLowerCase() ===
            selectedCategory.trim().toLowerCase()

        const matchesStatus =
            selectedStatus === "all" ||
            product.status === selectedStatus

        return matchesSearch && matchesCategory && matchesStatus
    })

    // Sort products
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
    // Reset pagination when filters or search change
    useEffect(() => {
        setCurrentPage(1)
    }, [search, selectedCategory, selectedStatus])


    // Delete product
    function handleDelete(id: number) {
        deleteProduct(id)
        toast.success("Product deleted successfully!")
    }

    // Open edit popup
    function handleEdit(product: Product) {
        setEditingProduct(product)
    }

    // Update product
    function handleUpdateProduct(updatedProduct: Product) {
        updateProduct(updatedProduct)
        setEditingProduct(null)
        toast.success("Product updated successfully!")
    }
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
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white hover:opacity-90"
                >
                    <Plus size={16} />
                    Add Product
                </Link>
            </div>

            {/* Search and Filters */}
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
                loading={!loaded}
                onDelete={handleDelete}
                onEdit={handleEdit}
            />

            {/* Edit Product Popup */}
            {editingProduct && (
                <EditProductModal
                    product={editingProduct}
                    onClose={() => setEditingProduct(null)}
                    onSubmit={handleUpdateProduct}
                />
            )}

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