import type { ReactNode } from "react"
import type { Metadata } from "next"
import DashboardShell from "@/components/layout/DashboardShell"

export const metadata: Metadata = {
    title: "Dashboard",
    description: "View your store performance, sales and recent orders.",
}

type DashboardLayoutProps = {
    children: ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <DashboardShell>
            {children}
        </DashboardShell>
    )
}