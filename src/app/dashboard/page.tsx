import { Package, ShoppingCart, IndianRupee, AlertTriangle, } from "lucide-react"
import StatCard from "@/components/dashboard/StatCard"
import SalesOverview from "../../components/dashboard/SalesOverview"
import RecentOrders from "../../components/dashboard/RecentOrders"
import TopSellingProducts from "../../components/dashboard/TopSellingProducts"
import { getDashboardData } from "@/lib/api"
import { formatCurrency } from "@/lib/utils"

export default async function DashboardPage() {

    const data = await getDashboardData()

    return (
        <div className="space-y-6">
            {/* Dashboard Heading */}
            <div>
                <h1 className="font-heading text-3xl font-semibold text-dark">
                    Dashboard
                </h1>

                <p className="mt-2 font-body text-grey">
                    Welcome Back! Here is your store overview.
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Products"
                    value={data.totalProducts}
                    icon={Package}
                    color="bg-red-50 text-primary"
                />

                <StatCard
                    title="Total Orders"
                    value={data.totalOrders}
                    icon={ShoppingCart}
                    color="bg-orange-50 text-orange-500"
                />

                <StatCard
                    title="Total Revenue"
                    value={formatCurrency(data.totalRevenue)}
                    icon={IndianRupee}
                    color="bg-green-50 text-green-600"
                />

                <StatCard
                    title="Low Stock"
                    value={data.lowStock}
                    icon={AlertTriangle}
                    color="bg-yellow-50 text-yellow-600"
                />
            </div>

            {/* Sales Overview */}
            <div className="mt-6">
                <SalesOverview sales={data.sales} />
            </div>

            <RecentOrders orders={data.orders} />

            <TopSellingProducts products={data.topProducts} />
        </div>
    )
}