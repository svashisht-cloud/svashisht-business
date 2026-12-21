import { Hero } from "@/components/Hero";
import { StyleExplorer } from "@/components/explorer/StyleExplorer";
import { Discover } from "@/components/Discover";
import { Compare } from "@/components/Compare";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Reviews } from "@/components/Reviews";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { JsonLd, organizationLd, websiteLd } from "@/components/JsonLd";

export default function Home() {
  return (
    <div id="top" className="frame">
      <JsonLd data={organizationLd()} />
      <JsonLd data={websiteLd()} />
      <main>
        <Hero />
        <StyleExplorer />
        <Discover />
        <Compare />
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
