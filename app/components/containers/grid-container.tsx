import type React from "react";
import { cn } from "~/lib/utils";

interface GridContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    columns?: number;
    gap?: number;
    children: React.ReactNode;
}

const columnsClassMapping: Record<number, string> = {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    5: "grid-cols-5",
    6: "grid-cols-6",
};

const gapClassMapping: Record<number, string> = {
    1: "gap-1",
    2: "gap-2",
    3: "gap-3",
    4: "gap-4",
    5: "gap-5",
    6: "gap-6",
    8: "gap-8",
};

export default function GridContainer({
    children,
    columns = 3,
    gap = 4,
    className,
    ...props
}: GridContainerProps) {
    // Use mapping or fall back to a default if not defined
    const columnsClass = columnsClassMapping[columns] || "grid-cols-3";
    const gapClass = gapClassMapping[gap] || "gap-4";

    return (
        <div className={cn("grid", columnsClass, gapClass, className)} {...props}>
            {children}
        </div>
    );
}
