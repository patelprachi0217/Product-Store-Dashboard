import { LucideIcon } from "lucide-react"

type StatCardProps = {
    title: string
    value: string | number
    icon: LucideIcon
    color: string
}

export default function StatCard({ title, value, icon: Icon, color, }: StatCardProps) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-grey">
                        {title}
                    </p>

                    <h2 className="mt-2 font-heading text-2xl font-semibold text-dark">
                        {value}
                    </h2>
                </div>

                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${color}`}>
                    <Icon size={23} />
                </div>
            </div>
        </div>
    )
}