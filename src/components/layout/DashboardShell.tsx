"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

import Sidebar from "./Sidebar"
import Header from "./Header"

type DashboardShellProps = {
    children: ReactNode
}

export default function DashboardShell({ children, }: DashboardShellProps) {

    // Mobile sidebar state
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Get current URL
    const pathname = usePathname();

    // Set page title according to current route
    const pageTitle =
        pathname === "/dashboard"
            ? "Dashboard"
            : pathname === "/dashboard/products"
                ? "Products"
                : pathname === "/dashboard/products/new"
                    ? "Add Product"
                    : pathname.endsWith("/edit")
                        ? "Edit Product"
                        : pathname.startsWith("/dashboard/products/")
                            ? "Product Details"
                            : "Dashboard";

    // Open or close sidebar
    const toggleSidebar = () => {
        setIsSidebarOpen((previousState) => !previousState);
    };

    // Close sidebar
    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };

    return (
        <div className="flex min-h-screen bg-white">

            {/* Sidebar */}
            <Sidebar
                pathname={pathname}
                isOpen={isSidebarOpen}
                onNavigate={closeSidebar}
            />

            {/* Mobile overlay */}
            {isSidebarOpen && (
                <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={closeSidebar}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />
            )}

            {/* Main content area */}
            <div className="flex min-w-0 flex-1 flex-col">

                {/* Header */}
                <Header
                    title={pageTitle}
                    isOpen={isSidebarOpen}
                    onMenuClick={toggleSidebar}
                />

                {/* Page content */}
                <main className="min-w-0 flex-1 bg-[#F8F8F8] p-4 sm:p-6 lg:p-8">
                    {children}
                </main>

            </div>

        </div>
    );
}