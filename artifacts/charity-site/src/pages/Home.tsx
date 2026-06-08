import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";
import { Team } from "@/components/sections/Team";
import { Projects } from "@/components/sections/Projects";
import { Elderly } from "@/components/sections/Elderly";
import { Children } from "@/components/sections/Children";
import { Volunteer } from "@/components/sections/Volunteer";
import { Donate } from "@/components/sections/Donate";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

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
        <Elderly />
        <Children />
        <Volunteer />
        <Donate />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
