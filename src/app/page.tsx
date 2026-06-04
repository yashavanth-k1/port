import { CustomCursor } from "@/components/CustomCursor";
import { BackgroundParticles } from "@/components/BackgroundParticles";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Achievements } from "@/components/Achievements";
import { Portfolio } from "@/components/Portfolio";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Feedback } from "@/components/Feedback";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative" suppressHydrationWarning={true}>
      <CustomCursor />
      <BackgroundParticles />
      <Navbar />
      
      <Hero />
      <About />
      <Skills />
      <Achievements />
      <Portfolio />
      <Services />
      <div suppressHydrationWarning>{<Testimonials />}</div>
      <Contact />
      <Feedback />
      
      <Footer />
    </main>
  );
}
