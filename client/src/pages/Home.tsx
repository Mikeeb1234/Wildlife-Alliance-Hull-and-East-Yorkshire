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
import ReviewsSection from "@/components/home/ReviewsSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import ContactSection from "@/components/home/ContactSection";
import MailingListPopup from "@/components/shared/MailingListPopup";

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
        <div id="trivia-quiz">
          <WildlifeTriviaGame />
        </div>
        <ReviewsSection />
        <NewsletterSection />
        <ContactSection />
      </main>
      <Footer />
      <MailingListPopup />
    </div>
  );
};

export default Home;
