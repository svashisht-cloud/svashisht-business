import { Hero } from "@/components/Hero";
import { StyleExplorer } from "@/components/explorer/StyleExplorer";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Reviews } from "@/components/Reviews";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div id="top" className="frame">
      <main>
        <Hero />
        <StyleExplorer />
        <Services />
        <Work />
        <Reviews />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
