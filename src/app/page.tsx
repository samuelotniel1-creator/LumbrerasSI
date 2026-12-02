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
import { getLandingImages } from "@/lib/landing-images";

// Página estática; se regenera al cambiar una imagen desde /admin/imagenes.
export default async function Home() {
  const images = await getLandingImages();

  return (
    <RequestProvider images={images}>
      <Header />
      <main>
        <Hero image={images.hero} />
        <Services images={images} />
        <HowItWorks />
        <Works />
        <About image={images.nosotros} />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <Reveal />
    </RequestProvider>
  );
}
