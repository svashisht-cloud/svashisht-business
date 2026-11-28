import { Hero } from "@/components/Hero";
import { HowIWork } from "@/components/HowIWork";
import { Services } from "@/components/Services";
import { Stack } from "@/components/Stack";
import { Work } from "@/components/Work";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingCta } from "@/components/FloatingCta";

export default function Home() {
  return (
    <div id="top" className="frame">
      <main>
        <Hero />
        <HowIWork />
        <Services />
        <Stack />
        <Work />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingCta />
    </div>
  );
}
