import {
    Globe,
    Sparkles,
    Target
} from "lucide-react"
import { Button } from "~/components/ui/button"
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger
} from "~/components/ui/tabs"

export default function About() {
    return (
        <section id="about" className="flex flex-col justify-center items-center gap-12 w-full min-h-svh">
            <div className="max-w-2xl text-center">
                <h2 className="mb-6 font-bold text-3xl">Built by innovators, for innovators</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                    We're a team of passionate builders who believe technology should empower, not complicate. Our mission is to
                    create tools that help businesses thrive in the digital age.
                </p>
            </div>
            <Tabs defaultValue="story" className="w-full max-w-4xl">
                <TabsList className="grid grid-cols-3 w-full">
                    <TabsTrigger value="story">Our Story</TabsTrigger>
                    <TabsTrigger value="mission">Mission</TabsTrigger>
                    <TabsTrigger value="team">Team</TabsTrigger>
                </TabsList>

                <TabsContent value="story" className="mt-8">
                    <div className="items-center gap-8 grid md:grid-cols-2">
                        <div>
                            <h3 className="mb-4 font-semibold text-xl">From idea to impact</h3>
                            <p className="mb-4 text-muted-foreground leading-relaxed">
                                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aut repellendus adipisci esse commodi hic voluptas ipsa vero consectetur sequi excepturi autem soluta veritatis labore, odio quaerat porro nisi? Aliquam, minus.
                            </p>
                            <p className="text-muted-foreground leading-relaxed">
                                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cum assumenda earum neque dicta aliquid harum unde, sunt dolore debitis dolorem natus cupiditate vel itaque odio velit eaque commodi ab cumque.
                            </p>
                        </div>
                        <div className="bg-muted/30 p-8 rounded-xl text-center">
                            <div className="mb-2 font-bold text-blue-500 text-3xl">10,000+</div>
                            <div className="text-muted-foreground">Happy customers</div>
                            <div className="mt-4 mb-2 font-bold text-green-500 text-3xl">99.9%</div>
                            <div className="text-muted-foreground">Uptime guarantee</div>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="mission" className="mt-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h3 className="mb-4 font-semibold text-xl">Empowering digital transformation</h3>
                        <p className="mb-6 text-muted-foreground leading-relaxed">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis earum nisi unde cum praesentium? Pariatur nostrum excepturi sit rem ea, nihil consectetur, debitis quasi, consequuntur eius possimus accusamus rerum voluptates.
                        </p>
                        <div className="gap-6 grid md:grid-cols-3 mt-8">
                            <div className="text-center">
                                <div className="flex justify-center items-center bg-blue-500/10 mx-auto mb-3 rounded-full w-12 h-12">
                                    <Sparkles className="w-6 h-6 text-blue-500" />
                                </div>
                                <h4 className="mb-2 font-semibold">Innovation</h4>
                                <p className="text-muted-foreground text-sm">Pushing boundaries with cutting-edge technology</p>
                            </div>
                            <div className="text-center">
                                <div className="flex justify-center items-center bg-green-500/10 mx-auto mb-3 rounded-full w-12 h-12">
                                    <Target className="w-6 h-6 text-green-500" />
                                </div>
                                <h4 className="mb-2 font-semibold">Focus</h4>
                                <p className="text-muted-foreground text-sm">Laser-focused on solving real problems</p>
                            </div>
                            <div className="text-center">
                                <div className="flex justify-center items-center bg-purple-500/10 mx-auto mb-3 rounded-full w-12 h-12">
                                    <Globe className="w-6 h-6 text-purple-500" />
                                </div>
                                <h4 className="mb-2 font-semibold">Impact</h4>
                                <p className="text-muted-foreground text-sm">Creating positive change at scale</p>
                            </div>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="team" className="mt-8">
                    <div className="mb-8 text-center">
                        <h3 className="mb-4 font-semibold text-xl">Meet the team</h3>
                        <p className="text-muted-foreground">
                            A diverse group of engineers, designers, and strategists united by our passion for building great
                            products.
                        </p>
                    </div>
                    <div className="gap-6 grid md:grid-cols-4">
                        {[
                            { name: "Alex Chen", role: "CEO & Co-founder", bg: "bg-blue-500" },
                            { name: "Sarah Kim", role: "CTO & Co-founder", bg: "bg-green-500" },
                            { name: "Marcus Johnson", role: "Head of Design", bg: "bg-purple-500" },
                            { name: "Elena Rodriguez", role: "VP Engineering", bg: "bg-orange-500" },
                        ].map((member, i) => (
                            <div key={i} className="text-center">
                                <div
                                    className={`${member.bg} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 text-white font-semibold`}
                                >
                                    {member.name
                                        .split(" ")
                                        .map((n) => n[0])
                                        .join("")}
                                </div>
                                <h4 className="font-semibold">{member.name}</h4>
                                <p className="text-muted-foreground text-sm">{member.role}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 text-center">
                        <p className="mb-4 text-muted-foreground">
                            We're always looking for talented people to join our mission.
                        </p>
                        <Button variant="outline">View Open Positions</Button>
                    </div>
                </TabsContent>
            </Tabs>
        </section>
    )
}