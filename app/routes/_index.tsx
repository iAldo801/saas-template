import { CenterContainer } from "~/components/containers/center-content";
import About from "~/components/home/about";
import Features from "~/components/home/features";
import Hero from "~/components/home/hero";
import Pricing from "~/components/home/pricing";

export default function Page() {
    return (
        <CenterContainer>
            <Hero />
            <Features />
            <About />
            <Pricing />
        </CenterContainer>
    );
}