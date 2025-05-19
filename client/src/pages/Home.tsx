import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroBanner from "@/components/home/HeroBanner";
import MissionSection from "@/components/home/MissionSection";
import AboutSection from "@/components/home/AboutSection";
import WildlifeRescueSection from "@/components/home/WildlifeRescueSection";
import SuccessStoriesSection from "@/components/home/SuccessStoriesSection";
import SupportSection from "@/components/home/SupportSection";
import GallerySection from "@/components/home/GallerySection";
import WildlifeTriviaGame from "@/components/home/WildlifeTriviaGame";
import NewsletterSection from "@/components/home/NewsletterSection";
import ContactSection from "@/components/home/ContactSection";

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <HeroBanner />
        <MissionSection />
        <AboutSection />
        <WildlifeRescueSection />
        <SuccessStoriesSection />
        <SupportSection />
        <GallerySection />
        <WildlifeTriviaGame />
        <NewsletterSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
