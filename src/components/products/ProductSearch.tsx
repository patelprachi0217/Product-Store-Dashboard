type Props = {
    search: string
    setSearch: (value: string) => void
}

export default function ProductSearch({ search, setSearch }: Props) {
    return (
        <input
            type="text"
            placeholder="Search products by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary sm:max-w-md"
        />
    )
}