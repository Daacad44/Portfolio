import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import ServicesSection from "@/components/services-section";
import ProjectsSection from "@/components/projects-section";
import PortfolioGallery from "@/components/portfolio-gallery";
import TestimonialsSection from "@/components/testimonials-section";
import AchievementsSection from "@/components/achievements-section";
import BlogSection from "@/components/blog-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ServicesSection />
      <ProjectsSection />
      <PortfolioGallery />
      <TestimonialsSection />
      <AchievementsSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
