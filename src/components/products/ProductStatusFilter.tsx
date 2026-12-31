import { PackageCheck } from "lucide-react"
import CustomDropdown from "@/components/ui/CustomDropdown"

type Props = {
    selectedStatus: string
    setSelectedStatus: (value: string) => void
}

const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "In Stock", label: "In Stock" },
    { value: "Low Stock", label: "Low Stock" },
    { value: "Out of Stock", label: "Out of Stock" },
]

export default function ProductStatusFilter({
    selectedStatus,
    setSelectedStatus,
}: Props) {

    return (
        <CustomDropdown
            options={statusOptions}
            selectedValue={selectedStatus}
            setSelectedValue={setSelectedStatus}
            icon={PackageCheck}
            placeholder="All Status"
        />
    )
}