import {
    ExternalLink,
    Github,
    Instagram,
    Mail,
    Twitter
} from "lucide-react"
import { Badge } from "~/components/ui/badge"
import { Button } from "~/components/ui/button"
import { Card, CardContent } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Separator } from "~/components/ui/separator"

export default function Footer() {

    const socialLinks = [
        {
            name: "Instagram",
            href: "#",
            icon: Instagram,
            color: "hover:text-pink-500",
        },
        {
            name: "Twitter",
            href: "#",
            icon: Twitter,
            color: "hover:text-blue-400",
        },
        {
            name: "GitHub",
            href: "#",
            icon: Github,
            color: "hover:text-white",
        },
    ]

    const footerSections = [
        {
            title: "Resources",
            links: [
                { name: "Online Guides", href: "#" },
                { name: "Conference Notes", href: "#" },
                { name: "Forum", href: "#" },
                { name: "Downloads", href: "#" },
                { name: "Upcoming Events", href: "#" },
            ],
        },
        {
            title: "Helpful Links",
            links: [
                { name: "FAQs", href: "#" },
                { name: "Support", href: "#" },
                {
                    name: "Live Chat",
                    href: "#",
                    badge: "Online",
                    external: true,
                },
            ],
        },
    ]

    return (
        <footer className="bg-background border-t">
            <div className="mx-auto px-4 py-16 container">
                <div className="flex lg:flex-row flex-col lg:justify-between lg:items-start gap-8 mb-16">
                    <div className="flex sm:flex-row flex-col sm:items-center gap-4 sm:text-left text-center">
                        <div className="flex justify-center sm:justify-start items-center text-primary">
                            <div className="flex justify-center items-center bg-primary/10 rounded-full w-10 h-10">
                                <div className="bg-primary rounded-full w-6 h-6"></div>
                            </div>
                        </div>
                        {/* <img src="/logo.webp" width={200} height={200} alt="Logo" /> */}
                        <div>
                            <h2 className="font-bold text-foreground text-2xl">Company Name</h2>
                            <p className="mt-1 text-muted-foreground text-sm">Building the future</p>
                        </div>
                    </div>
                    <Card className="mx-auto lg:mx-0 max-w-md">
                        <CardContent className="p-6">
                            <p className="mb-4 text-muted-foreground text-sm leading-relaxed">
                                Stay updated with our latest news, product updates, and exclusive content delivered straight to your
                                inbox.
                            </p>
                        </CardContent>
                    </Card>
                </div>
                <Separator className="mb-16" />
                <div className="gap-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mb-16">
                    {footerSections.map((section) => (
                        <div key={section.title} className="sm:text-left text-center">
                            <h3 className="mb-6 font-semibold text-foreground text-lg">{section.title}</h3>
                            <ul className="space-y-4">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            className="group inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                                        >
                                            <span>{link.name}</span>
                                            {link.badge && (
                                                <Badge variant="secondary" className="text-xs animate-pulse">
                                                    {link.badge}
                                                </Badge>
                                            )}
                                            {link.external && (
                                                <ExternalLink className="opacity-0 group-hover:opacity-100 w-3 h-3 transition-opacity" />
                                            )}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <div className="md:col-span-2 sm:text-left text-center">
                        <h3 className="mb-6 font-semibold text-foreground text-lg">Stay Connected</h3>
                        <div className="space-y-4">
                            <div className="flex sm:flex-row flex-col gap-3">
                                <div className="flex-1">
                                    <Input
                                        type="email"
                                        placeholder="Enter your email address"
                                        className="w-full"
                                    />
                                </div>
                                <Button type="submit" className="whitespace-nowrap">

                                    <Mail className="mr-2 w-4 h-4" />
                                    Subscribe
                                </Button>
                            </div>
                            <p className="text-muted-foreground text-xs">
                                By subscribing, you agree to our Privacy Policy and consent to receive updates from our company.
                            </p>
                        </div>
                    </div>
                </div>
                <Separator className="mb-8" />
                <div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-6">
                    <p className="text-muted-foreground text-sm sm:text-left text-center">
                        © {new Date().getFullYear()} Company Name. All rights reserved.
                    </p>
                    <div className="flex justify-center sm:justify-end gap-4">
                        {socialLinks.map((social) => {
                            const Icon = social.icon
                            return (
                                <Button
                                    key={social.name}
                                    variant="ghost"
                                    size="icon"
                                    asChild
                                    className={`text-muted-foreground transition-colors duration-200 ${social.color}`}
                                >
                                    <a
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Follow us on ${social.name}`}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </a>
                                </Button>
                            )
                        })}
                    </div>
                </div>
            </div>
        </footer>
    )
}