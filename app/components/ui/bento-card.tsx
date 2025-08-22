import type React from "react"
import { cn } from "~/lib/utils"
import { Card } from "./card"

interface BentoCardProps {
    title: string
    description: string
    icon: React.ReactNode
    className?: string
    children?: React.ReactNode
}

export function BentoCard({ title, description, icon, className, children }: BentoCardProps) {
    return (
        <Card
            className={cn(
                "flex flex-col bg-card p-6 border-border h-[400px] transition-colors duration-200",
                className,
            )}
        >
            <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-500/10 p-2 rounded-lg text-green-500">{icon}</div>
                <h3 className="font-semibold text-card-foreground text-xl">{title}</h3>
            </div>

            <p className="flex-1 mb-4 text-muted-foreground">{description}</p>

            {children && <div className="mt-auto">{children}</div>}
        </Card>
    )
}
