import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import MobileBar from "@/components/MobileBar";
import { RequestProvider } from "@/components/RequestContext";
import Reveal from "@/components/Reveal";
import Services from "@/components/Services";
import Works from "@/components/Works";

export default function Home() {
  return (
    <RequestProvider>
      <Header />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Works />
        <About />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <Reveal />
    </RequestProvider>
  );
}
