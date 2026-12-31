"use client"

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, LabelList } from "recharts"

import type { SalesChartItem } from "@/types/cart"
import { formatCurrency } from "@/lib/utils"

type SalesOverviewProps = {
    sales: SalesChartItem[]
}

export default function SalesOverview({ sales, }: SalesOverviewProps) {

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6">
            {/* Chart Heading */}
            <div className="mb-6">
                <h2 className="font-heading text-xl font-semibold text-dark">
                    Sales Overview
                </h2>

                <p className="mt-1 text-sm text-grey">
                    Overview of store sales
                </p>
            </div>

            {/* Line Graph */}
            {sales.length === 0 ? (
                <p className="py-10 text-center text-grey">
                    No sales data available.
                </p>
            ) : (

                <div className="mt-4 h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={sales}
                            margin={{
                                top: 30,
                                right: 25,
                                left: 15,
                                bottom: 10,
                            }}
                        >

                            {/* X Axis */}
                            <XAxis
                                dataKey="label"
                                axisLine={{ stroke: "#979797", strokeWidth: 1 }}
                                tickLine={false}
                                tick={{ fill: "#979797", fontSize: 12 }}
                            />

                            {/* Y Axis */}
                            <YAxis
                                axisLine={{ stroke: "#979797", strokeWidth: 1 }}
                                tickLine={false}
                                tick={{ fill: "#979797", fontSize: 11 }}
                                tickFormatter={(value) =>
                                    formatCurrency(Number(value))
                                }
                            />

                            {/* Hover Tooltip */}
                            <Tooltip
                                formatter={(value) =>
                                    formatCurrency(Number(value))
                                }
                                contentStyle={{
                                    borderRadius: "8px",
                                    border: "1px solid #EEEEEE",
                                }}
                            />

                            {/* Sales Line */}
                            <Line
                                type="monotone"
                                dataKey="amount"
                                stroke="#C92C2E"
                                strokeWidth={3}
                                dot={{
                                    r: 5,
                                    fill: "#C92C2E",
                                    stroke: "#FFFFFF",
                                    strokeWidth: 2,
                                }}
                                activeDot={{ r: 7 }}
                            >

                                {/* Sales Values */}
                                <LabelList
                                    dataKey="amount"
                                    position="top"
                                    formatter={(value) =>
                                        formatCurrency(Number(value))
                                    }
                                    fill="#979797"
                                    fontSize={10}
                                />
                            </Line>
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    )
}