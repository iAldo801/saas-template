import { Check } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";

export default function Pricing() {
    return (
        <section id="pricing" className="flex flex-col justify-center items-center gap-12 w-full min-h-svh">
            <div className="max-w-2xl text-center">
                <h2 className="mb-6 font-bold text-3xl">Simple, transparent pricing</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                    Choose the plan that's right for your business. All plans include our core features with no hidden fees.
                </p>
            </div>
            <div className="gap-8 grid md:grid-cols-3 w-full max-w-5xl">
                <Card className="relative hover:shadow-lg transition-shadow">
                    <CardHeader className="text-center">
                        <CardTitle>Starter</CardTitle>
                        <CardDescription>Perfect for small teams getting started</CardDescription>
                        <div className="mt-4">
                            <span className="font-bold text-3xl">$29</span>
                            <span className="text-muted-foreground">/month</span>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full">Get Started</Button>
                    </CardFooter>
                </Card>
                <Card className="relative hover:shadow-lg border-2 border-primary transition-shadow">
                    <div className="-top-3 left-1/2 absolute -translate-x-1/2 transform">
                        <Badge>Most Popular</Badge>
                    </div>
                    <CardHeader className="text-center">
                        <CardTitle>Pro</CardTitle>
                        <CardDescription>Best for growing businesses</CardDescription>
                        <div className="mt-4">
                            <span className="font-bold text-3xl">$79</span>
                            <span className="text-muted-foreground">/month</span>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full">Get Started</Button>
                    </CardFooter>
                </Card>
                <Card className="relative hover:shadow-lg transition-shadow">
                    <CardHeader className="text-center">
                        <CardTitle>Enterprise</CardTitle>
                        <CardDescription>For large organizations with advanced needs</CardDescription>
                        <div className="mt-4">
                            <span className="font-bold text-3xl">Custom</span>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-sm">Lorem Ipsum</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="bg-transparent w-full">
                            Contact Sales
                        </Button>
                    </CardFooter>
                </Card>
            </div>
            <div className="max-w-2xl text-center">
                <p className="mb-4 text-muted-foreground">All plans include a 14-day free trial. No credit card required.</p>
                <div className="flex flex-wrap justify-center gap-6 text-muted-foreground text-sm">
                    <span>✓ Lorem Ipsum</span>
                    <span>✓ Lorem Ipsum</span>
                    <span>✓ Lorem Ipsum</span>
                </div>
            </div>
        </section>
    )
}