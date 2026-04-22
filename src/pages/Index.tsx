import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TransformationGallery from "@/components/TransformationGallery";
import ServicesSection from "@/components/ServicesSection";
import AcademySection from "@/components/AcademySection";
import AuthoritySection from "@/components/AuthoritySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import LeadCaptureSection from "@/components/LeadCaptureSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Janna Salih — Award-Winning Lip Blush & PMU Artist in Dubai</title>
        <meta
          name="description"
          content="Dubai's premier permanent makeup artist. Award-winning lip blush, powder brows, and microblading. International trainer & competition judge. Book your consultation today."
        />
        <meta name="keywords" content="Lip Blush Dubai, Permanent Brows Dubai, PMU Dubai, Microblading Dubai, Powder Brows Dubai, Permanent Makeup Training" />
        <link rel="canonical" href="https://jannasalih.com" />
      </Helmet>
      <Navbar />
      <main>
        <HeroSection />
        <TransformationGallery />
        <ServicesSection />
        <AcademySection />
        <AuthoritySection />
        <TestimonialsSection />
        <LeadCaptureSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Index;
