import { ArrowDownUp } from "lucide-react"
import CustomDropdown from "@/components/ui/CustomDropdown"

type Props = {
    sortBy: string
    setSortBy: (value: string) => void
}

const sortOptions = [
    { value: "default", label: "Default Sorting" },
    { value: "name-asc", label: "Name: A to Z" },
    { value: "name-desc", label: "Name: Z to A" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "stock-asc", label: "Stock: Low to High" },
    { value: "stock-desc", label: "Stock: High to Low" },
]

export default function ProductSort({ sortBy, setSortBy }: Props) {

    return (
        <CustomDropdown
            options={sortOptions}
            selectedValue={sortBy}
            setSelectedValue={setSortBy}
            icon={ArrowDownUp}
            placeholder="Default Sorting"
        />
    )
}