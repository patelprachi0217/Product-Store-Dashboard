import { formatCategory } from "@/lib/utils"

type Props = {
    categories: string[]
    selectedCategory: string
    setSelectedCategory: (value: string) => void
}

export default function ProductCategoryFilter({
    categories,
    selectedCategory,
    setSelectedCategory,
}: Props) {
    return (
        <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary sm:max-w-md"
        >
            <option value="all">All Categories</option>

            {categories.map((category) => (
                <option key={category} value={category}>
                    {formatCategory(category)}
                </option>
            ))}
        </select>
    )
}