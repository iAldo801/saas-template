import type React from "react"
import { cn } from "~/lib/utils"

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode
}

export function Container({ children, className, ...props }: ContainerProps) {
    return (
        <main className={cn("flex flex-col mx-auto px-4 pt-4 w-full min-h-svh container", className)} {...props}>
            {children}
        </main>
    )
}