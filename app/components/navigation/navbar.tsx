"use client"

import { Link } from "@remix-run/react"
import { Menu } from "lucide-react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { useState } from "react"
import { Button } from "~/components/ui/button"
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from "~/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "~/components/ui/sheet"

const navigationLinks = [
    { href: "/", label: "Home" },
    { href: "#features", label: "Features" },
    { href: "#about", label: "About us" },
    { href: "#pricing", label: "Pricing" },
]

export default function Navbar() {
    const [isVisible, setIsVisible] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)

    const { scrollY } = useScroll()

    useMotionValueEvent(scrollY, "change", (currentScrollY) => {
        if (currentScrollY < 10) {
            setIsVisible(true)
        } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
            setIsVisible(false)
        } else if (currentScrollY < lastScrollY) {
            setIsVisible(true)
        }

        setLastScrollY(currentScrollY)
    })

    return (
        <motion.nav
            className="top-0 right-0 left-0 z-50 fixed bg-background/80 backdrop-blur-md border-b w-full h-16"
            animate={{
                y: isVisible ? 0 : "-100%",
            }}
            transition={{
                duration: 0.3,
                ease: "easeInOut",
            }}
        >
            <div className="flex justify-between items-center gap-4 mx-auto px-4 h-full container">
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="size-8">
                                <Menu className="w-4 h-4" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-64">
                            <div className="flex flex-col gap-4 mt-8">
                                <NavigationMenu orientation="vertical" className="w-full">
                                    <NavigationMenuList className="flex-col items-start gap-2 w-full">
                                        {navigationLinks.map((link, index) => (
                                            <NavigationMenuItem key={index} className="w-full">
                                                <NavigationMenuLink
                                                    href={link.href}
                                                    className="w-full font-medium text-muted-foreground hover:text-primary text-lg text-left transition-colors"
                                                >
                                                    {link.label}
                                                </NavigationMenuLink>
                                            </NavigationMenuItem>
                                        ))}
                                    </NavigationMenuList>
                                </NavigationMenu>
                                <div className="mt-4">
                                    <NavigationMenu className="w-full">
                                        <NavigationMenuList className="w-full">
                                            <NavigationMenuItem className="w-full">
                                                <Link to="/" className="w-full">
                                                    <Button className="w-full">Dashboard</Button>
                                                </Link>
                                            </NavigationMenuItem>
                                        </NavigationMenuList>
                                    </NavigationMenu>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
                <div className="flex items-center gap-2">
                    {/* <img src="/logo.webp" width={200} height={200} alt="Logo" /> */}
                    <h2 className="font-bold text-primary text-2xl">
                        Lorem Ipsum
                    </h2>
                </div>
                <div className="flex items-center gap-6">
                    <NavigationMenu className="max-md:hidden">
                        <NavigationMenuList className="gap-2">
                            {navigationLinks.map((link, index) => (
                                <NavigationMenuItem key={index}>
                                    <NavigationMenuLink
                                        href={link.href}
                                        className="py-1.5 font-medium text-muted-foreground hover:text-primary"
                                    >
                                        {link.label}
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                <div className="flex items-center gap-6">
                    <NavigationMenu className="max-md:hidden">
                        <NavigationMenuList className="gap-2">
                            <NavigationMenuItem>
                                <Link to="/">
                                    <Button className="hover:cursor-pointer">CTA</Button>
                                </Link>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>
            </div>
        </motion.nav>
    )
}