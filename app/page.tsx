import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Experience from "@/components/sections/Experience";
import Stack from "@/components/sections/Stack";
import Lab from "@/components/sections/Lab";
import Thinking from "@/components/sections/Thinking";
import Beyond from "@/components/sections/Beyond";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Work />
      <Experience />
      <Stack />
      <Lab />
      <Thinking />
      <Beyond />
      <Contact />
      <Footer />
    </main>
  );
}
