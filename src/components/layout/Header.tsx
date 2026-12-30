import { Menu, X, User } from "lucide-react"

type HeaderProps = {
    title: string
    isOpen: boolean
    onMenuClick: () => void
}

export default function Header({ title, isOpen, onMenuClick, }: HeaderProps) {
    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">

            {/* Left side: Menu and title */}
            <div className="flex items-center gap-4">

                {/* Mobile menu button */}
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
                >
                    {isOpen ? <X size={23} /> : <Menu size={23} />}
                </button>

                {/* Page title */}
                <h1 className="font-heading text-xl font-semibold text-dark sm:text-2xl">
                    {title}
                </h1>
            </div>

            {/* Admin profile */}
            <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-peach font-semibold text-dark">
                    <User />
                </div>

                <div className="hidden sm:block">
                    <p className="text-sm font-semibold text-dark">
                        Admin
                    </p>

                    <p className="text-xs text-grey">
                        Store Administrator
                    </p>
                </div>
            </div>
        </header>
    )
}