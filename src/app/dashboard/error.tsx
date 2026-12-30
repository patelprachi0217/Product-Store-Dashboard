"use client"

type ErrorProps = {
    error: Error & { digest?: string }
    reset: () => void
}

export default function DashboardError({ error, reset, }: ErrorProps) {
    return (
        <div className="flex min-h-75 flex-col items-center justify-center gap-4 text-center">

            <h2 className="font-heading text-xl font-semibold text-dark">
                Something went wrong!
            </h2>

            <p className="font-body text-sm text-grey">
                {error.message || "Unable to load dashboard data."}
            </p>

            <button
                onClick={reset}
                className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white"
            >
                Try Again
            </button>

        </div>
    )
}
