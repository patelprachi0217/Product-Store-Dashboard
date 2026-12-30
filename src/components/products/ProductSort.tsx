type Props = {
    sortBy: string
    setSortBy: (value: string) => void
}

export default function ProductSort({ sortBy, setSortBy }: Props) {
    return (
        <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary sm:max-w-md"
        >
            <option value="default">Default Sorting</option>

            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>

            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>

            <option value="stock-asc">Stock: Low to High</option>
            <option value="stock-desc">Stock: High to Low</option>
        </select>
    )
}