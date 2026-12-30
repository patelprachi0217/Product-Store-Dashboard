type Props = {
    selectedStatus: string
    setSelectedStatus: (value: string) => void
}

export default function ProductStatusFilter({
    selectedStatus,
    setSelectedStatus,
}: Props) {
    return (
        <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary sm:max-w-md"
        >
            <option value="all">All Status</option>
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
        </select>
    )
}