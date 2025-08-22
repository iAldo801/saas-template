import {
    BarChart3,
    Bot,
    Globe,
    Lock,
    Sparkles,
    Target,
    Zap
} from "lucide-react";
import { BentoGrid } from "~/components/containers/bento-grid-container";
import { BentoCard } from "~/components/ui/bento-card";

export default function Features() {
    return (
        <section id="features" className="flex flex-row justify-center items-center gap-12 w-full min-h-svh">
            <BentoGrid>
                <BentoCard
                    title="AI-Powered Analytics"
                    description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam consequatur id itaque quae minima ex sed aspernatur eveniet officiis, eos assumenda obcaecati illum nemo beatae quidem aut hic, ab laboriosam."
                    icon={<Bot className="size-5" />}
                    className="lg:col-span-2"
                >
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground text-sm">Revenue Growth</span>
                            <span className="text-green-500">+24.5%</span>
                        </div>
                        <div className="bg-muted rounded-full w-full h-2">
                            <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-full w-3/4 h-2"></div>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground text-xs">
                            <Sparkles className="w-3 h-3" />
                            <span>AI recommendations available</span>
                        </div>
                    </div>
                </BentoCard>
                <BentoCard
                    title="Advanced Security"
                    description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque deserunt a ducimus possimus? Eius blanditiis quibusdam nam veritatis enim cumque expedita laborum iure odio sit, sed error magni pariatur minus."
                    icon={<Lock className="w-5 h-5" />}
                >
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-green-500 text-sm">
                            <div className="bg-green-500 rounded-full w-2 h-2"></div>
                            <span>SOC 2 Compliant</span>
                        </div>
                        <div className="flex items-center gap-2 text-green-500 text-sm">
                            <div className="bg-green-500 rounded-full w-2 h-2"></div>
                            <span>256-bit Encryption</span>
                        </div>
                        <div className="flex items-center gap-2 text-green-500 text-sm">
                            <div className="bg-green-500 rounded-full w-2 h-2"></div>
                            <span>GDPR Ready</span>
                        </div>
                    </div>
                </BentoCard>
                <BentoCard
                    title="Lightning Fast Performance"
                    description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam at explicabo quisquam rem aspernatur ab tempore perferendis ducimus iusto provident, eaque sit magnam ea corporis aliquam asperiores necessitatibus quis maiores."
                    icon={<Zap className="w-5 h-5" />}
                >
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 blur-xl rounded-lg"></div>
                        <div className="relative bg-muted/30 p-3 rounded-lg text-center">
                            <div className="text-yellow-500 text-2xl">47ms</div>
                            <div className="text-muted-foreground text-xs">Average response time</div>
                        </div>
                    </div>
                </BentoCard>
                <BentoCard
                    title="Smart Automation"
                    description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam excepturi nobis magni, debitis nostrum est! Fugit illum nobis quam eveniet in distinctio. Molestiae harum eligendi ex debitis fuga dolorem corrupti."
                    icon={<Target className="w-5 h-5" />}
                >
                    <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-muted-foreground">Tasks Automated</span>
                            <span>1,247</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-muted-foreground">Time Saved</span>
                            <span>32.5 hrs</span>
                        </div>
                        <div className="bg-muted rounded-full w-full h-1">
                            <div className="bg-blue-500 rounded-full w-4/5 h-1"></div>
                        </div>
                    </div>
                </BentoCard>
                <BentoCard
                    title="Global Scale"
                    description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequatur vero consequuntur optio, quae iure id nam ipsam cumque ab doloribus facilis? Possimus perspiciatis magnam architecto repellendus debitis ratione, harum eligendi."
                    icon={<Globe className="w-5 h-5" />}
                >
                    <div className="flex items-center gap-3">
                        <div className="gap-1 grid grid-cols-3">
                            {Array.from({ length: 9 }).map((_, i) => (
                                <div key={i} className={`w-2 h-2 rounded-full ${i < 6 ? "bg-green-500" : "bg-muted"}`}></div>
                            ))}
                        </div>
                        <div className="text-muted-foreground text-xs">
                            <div>6 regions active</div>
                            <div>99.99% uptime</div>
                        </div>
                    </div>
                </BentoCard>
                <BentoCard
                    title="Advanced Analytics"
                    description="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Hic eveniet quisquam temporibus cumque doloribus impedit, tenetur, exercitationem tempore incidunt itaque earum illo? Consectetur voluptas beatae quidem dicta vero sequi officia."
                    icon={<BarChart3 className="w-5 h-5" />}
                    className="lg:col-span-2"
                >
                    <div className="flex items-end gap-1 h-16">
                        {Array.from({ length: 12 }).map((_, i) => (
                            <div
                                key={i}
                                className="flex-1 bg-gradient-to-t from-blue-500 to-blue-300 rounded-sm"
                                style={{ height: `${Math.random() * 200 + 70}%` }}
                            ></div>
                        ))}
                    </div>
                    <div className="flex items-center gap-4 mt-3 text-muted-foreground text-xs">
                        <span>Real-time data</span>
                        <span>Custom reports</span>
                        <span>Export ready</span>
                    </div>
                </BentoCard>
            </BentoGrid>
        </section>
    )
}