import type React from "react"
import { cn } from "~/lib/utils"

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
}

export function CenterContainer({ children, className, ...props }: ContainerProps) {
  return (
    <div className={cn("flex flex-col flex-1 items-center", className)} {...props}>
      {children}
    </div>
  )
}