import { SlidersHorizontal } from "lucide-react"
import CustomDropdown from "@/components/ui/CustomDropdown"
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

    const categoryOptions = [
        { value: "all", label: "All Categories" },
        ...categories.map((category) => ({
            value: category,
            label: formatCategory(category),
        })),
    ]

    return (
        <CustomDropdown
            options={categoryOptions}
            selectedValue={selectedCategory}
            setSelectedValue={setSelectedCategory}
            icon={SlidersHorizontal}
            placeholder="All Categories"
        />
    )
}
