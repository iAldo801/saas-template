import type { ReactNode } from "react"

interface BentoGridProps {
    children: ReactNode
}

export function BentoGrid({ children }: BentoGridProps) {
    return <div className="gap-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-fr">{children}</div>
}
