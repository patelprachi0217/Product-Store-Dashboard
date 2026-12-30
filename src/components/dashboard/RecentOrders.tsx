import type { DashboardOrder } from "@/types/cart"
import { formatCurrency } from "@/lib/utils"

type RecentOrdersProps = {
    orders: DashboardOrder[]
}

export default function RecentOrders({ orders }: RecentOrdersProps) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6">

            {/* Heading */}
            <h2 className="font-heading text-xl font-semibold text-dark">
                Recent Orders
            </h2>

            <p className="mt-1 text-sm text-grey">
                Latest customer orders
            </p>

            {/* Orders Table */}
            <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-150 text-left text-sm">
                    {/* Table Heading */}
                    <thead>
                        <tr className="border-b border-gray-200 text-grey">
                            <th className="px-4 py-3">Order ID</th>
                            <th className="px-4 py-3">Customer</th>
                            <th className="px-4 py-3">Date</th>
                            <th className="px-4 py-3">Amount</th>
                            <th className="px-4 py-3">Status</th>
                        </tr>
                    </thead>

                    {/* Table Data */}
                    <tbody>
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="py-8 text-center text-grey">
                                    No orders available.
                                </td>
                            </tr>
                        ) : (
                            orders.map((order) => (
                                <tr
                                    key={order.id}
                                    className="border-b border-gray-100"
                                >
                                    <td className="px-10 py-4 font-medium">
                                        {order.id}
                                    </td>

                                    <td className="px-4 py-4">
                                        {order.customer}
                                    </td>

                                    <td className="px-4 py-4 text-grey">
                                        {order.date ?? "Not Available"}
                                    </td>

                                    <td className="px-4 py-4 font-medium">
                                        {formatCurrency(order.amount)}
                                    </td>

                                    <td className="px-4 py-4">
                                        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-600">
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
