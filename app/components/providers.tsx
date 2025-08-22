"use client";

import { ReactNode } from "react";
import { TooltipProvider } from "./ui/tooltip";

interface Props {
    children: ReactNode;
}

export default function Providers({ children }: Props) {
    return (
        <TooltipProvider delayDuration={0}>
            {children}
        </TooltipProvider>
    );
}