import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import BrandStory from "@/components/BrandStory";
import SignatureMenu from "@/components/SignatureMenu";
import TheExperience from "@/components/TheExperience";
import VisitUs from "@/components/VisitUs";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <BrandStory />
        <SignatureMenu />
        <TheExperience />
        <VisitUs />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
