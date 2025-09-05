import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import profileImage from "@assets/033A2171 copy_1756810697849.jpg";
import logoImage from "@assets/BOOTAN DEVELOPER LOGO DESIGN-05_1757092993050.png";

export default function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-28 md:pt-32 lg:pt-36 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image - Left Side */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative w-80 h-80">
              <img
                src={profileImage}
                alt="Daacad - Professional Developer"
                className="w-full h-full object-cover rounded-2xl border-4 border-primary animate-glow shadow-2xl"
                data-testid="img-profile"
              />
              <div className="absolute inset-0 rounded-2xl border-4 border-secondary animate-pulse opacity-30"></div>
            </div>
          </div>

          {/* Content - Right Side */}
          <div className="text-center lg:text-left">
            {/* Logo in hero section */}
            <div className="flex justify-center lg:justify-start mb-8">
              <img
                src={logoImage}
                alt="Daacad Developer Logo"
                className="h-24 md:h-28 w-auto object-contain animate-logo-glow"
                data-testid="img-hero-logo"
              />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4" data-testid="text-name">
              <span className="gradient-text">Daacad</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-muted-foreground mb-6" data-testid="text-title">
              Full-Stack Developer & Designer
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl" data-testid="text-tagline">
              Crafting innovative digital solutions with expertise in web development, mobile apps, and creative design.
              Transforming ideas into functional, beautiful experiences.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <Button
                onClick={() => scrollToSection("#projects")}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all transform hover:scale-105"
                data-testid="button-view-work"
              >
                View My Work
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("#contact")}
                className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all"
                data-testid="button-get-in-touch"
              >
                Get In Touch
              </Button>
            </div>

            <div className="mt-12 flex justify-center lg:justify-start space-x-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-2xl"
                data-testid="link-github"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-2xl"
                data-testid="link-linkedin"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-2xl"
                data-testid="link-twitter"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="https://dribbble.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-2xl"
                data-testid="link-dribbble"
              >
                <i className="fab fa-dribbble"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-2xl text-muted-foreground" />
      </div>
    </section>
  );
}
