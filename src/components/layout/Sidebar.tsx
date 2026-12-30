import Link from "next/link"
import Image from "next/image"
import { LayoutDashboard, Package, X } from "lucide-react"

// Props received from DashboardShell
type SidebarProps = {
    pathname: string
    isOpen: boolean
    onNavigate: () => void
}

// Sidebar navigation items
const navigationItems = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "Products",
        href: "/dashboard/products",
        icon: Package,
    },
]

export default function Sidebar({ pathname, isOpen, onNavigate, }: SidebarProps) {
    return (
        <div
            className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 shrink-0 flex-col bg-dark px-5 py-6 text-white transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"
                } lg:sticky lg:top-0 lg:translate-x-0`}
        >
            {/* Logo */}
            <div className="mb-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-lg">
                        <Image
                            src="/logo.png"
                            alt="Product Store Logo"
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-contain"
                        />
                    </div>

                    <h2 className="font-heading text-lg font-semibold">
                        Product Store
                    </h2>
                </div>

                {/* Close button – mobile only */}
                <button
                    type="button"
                    onClick={onNavigate}
                    aria-label="Close sidebar"
                    className="rounded-lg p-2 text-white hover:bg-white/10 lg:hidden"
                >
                    <X size={22} />
                </button>

            </div>

            {/* Navigation heading */}
            <p className="mb-4 px-3 text-xs uppercase tracking-widest text-grey">
                Navigation
            </p>

            {/* Navigation links */}
            <nav className="flex flex-col gap-2">
                {navigationItems.map((item) => {
                    const Icon = item.icon

                    // Check which page is currently active
                    const isActive =
                        item.href === "/dashboard"
                            ? pathname === item.href
                            : pathname.startsWith(item.href)

                    // Apply different styles to active and inactive links
                    const linkStyle = isActive
                        ? "bg-primary text-white"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={onNavigate}
                            aria-current={isActive ? "page" : undefined}
                            className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${linkStyle}`}
                        >
                            <Icon size={19} />
                            <span>{item.name}</span>
                        </Link>
                    )
                })}
            </nav>
        </div>
    )
}