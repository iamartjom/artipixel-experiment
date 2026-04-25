import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ServicesPreview from "@/components/sections/ServicesPreview";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import USP from "@/components/sections/USP";
import Process from "@/components/sections/Process";
import AboutMe from "@/components/sections/AboutMe";
import FAQ from "@/components/sections/FAQ";
import FooterCTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TrustBar />
      <ServicesPreview />
      <PortfolioPreview />
      <USP />
      <Process />
      <AboutMe />
      <FAQ />
      <FooterCTA />
    </div>
  );
}
