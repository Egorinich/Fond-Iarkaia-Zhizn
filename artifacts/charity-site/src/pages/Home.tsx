import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";
import { Team } from "@/components/sections/Team";
import { Projects } from "@/components/sections/Projects";
import { Children } from "@/components/sections/Children";
import { Stories } from "@/components/sections/Stories";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Volunteer } from "@/components/sections/Volunteer";
import { News } from "@/components/sections/News";
import { Donate } from "@/components/sections/Donate";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";

export default function Home() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary/20">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Stats />
        <Team />
        <Projects />
        <Children />
        <Stories />
        <Gallery />
        <Testimonials />
        <Volunteer />
        <News />
        <Donate />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
