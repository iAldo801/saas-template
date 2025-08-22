"use client";

import { motion } from "motion/react";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger
} from "~/components/ui/tooltip";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

export default function Hero() {
    return (
        <section className="flex flex-col justify-center items-center gap-0 sm:gap-0 md:gap-0 lg:gap-12 w-full min-h-svh">
            <div className="flex flex-row justify-between items-center gap-12 w-full">
                <div className="max-w-[500px]">
                    <Badge className="mb-4">Lorem Ipsum</Badge>
                    <h1 className="mb-4 text-4xl leading-tight">
                        Empowering your digital journey with cutting-edge solutions
                    </h1>
                    <p className="mb-6 text-muted-foreground text-lg leading-relaxed">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam, officiis, aspernatur temporibus expedita accusantium rerum vitae aliquid mollitia aliquam iste porro quis doloribus quia repudiandae laborum facilis inventore. Tempore, adipisci?
                    </p>
                    <div className="flex gap-3">
                        <Button>Primary CTA</Button>
                        <Button variant="outline" className="bg-transparent hover:!bg-input">
                            Secondary CTA
                        </Button>
                    </div>
                </div>
                <div className="relative flex-1 max-w-[600px] overflow-hidden">
                    <motion.div
                        initial={{ x: "50%" }}
                        whileHover={{ x: 0 }}
                        transition={{ type: "keyframes" }}
                        className="flex-1 bg-muted/50 shadow-xl rounded-xl min-h-[100vh] md:min-h-min aspect-video"
                    />
                </div>
            </div>
            <div className="space-y-4 mb-12">
                <div className="flex sm:flex-row flex-col justify-center items-center gap-6 sm:gap-8">
                    <p className="font-medium text-muted-foreground text-sm">Trusted by leading companies</p>
                    <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <Tooltip key={index} delayDuration={0}>
                                <TooltipTrigger>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        whileHover={{ scale: 1.1 }}
                                        className="flex justify-center items-center bg-card hover:bg-card/50 shadow-sm hover:shadow-md border rounded-md size-12 sm:size-14 transition-all duration-200"
                                    >
                                        <div className="bg-gradient-to-br from-gray-400 to-gray-600 rounded w-6 sm:w-7 h-6 sm:h-7"></div>
                                    </motion.div>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="font-medium">Company {index + 1}</p>
                                </TooltipContent>
                            </Tooltip>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}