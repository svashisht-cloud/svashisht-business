import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Team } from "@/components/Team";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div id="top" className="frame">
      <main>
        <Hero />
        <Services />
        <Work />
        <Team />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
