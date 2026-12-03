import { Footer } from "@/components/layout/Footer";
import { About } from "@/components/sections/About";
import { AiSection } from "@/components/sections/AiSection";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { HeroBento } from "@/components/sections/HeroBento";
import { Research } from "@/components/sections/Research";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <div id="content" className="relative z-(--z-content)">
      <main>
        <HeroBento />
        <About />
        <Skills />
        <AiSection />
        <Work />
        <Research />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
