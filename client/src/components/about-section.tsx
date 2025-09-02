import { Card } from "@/components/ui/card";
import profileImage from "@assets/033A2171 copy_1756810697849.jpg";

const expertiseAreas = [
  {
    title: "Web Design",
    description: "Creating responsive, modern websites",
  },
  {
    title: "Mobile App Design",
    description: "iOS and Android app interfaces",
  },
  {
    title: "UI/UX Design",
    description: "User-centered design solutions",
  },
  {
    title: "Content Creation",
    description: "Writing, video editing, and graphics",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-about-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-about-subtitle">
            Passionate about creating digital experiences that make a difference
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-4" data-testid="text-journey-title">My Journey</h3>
            <p className="text-muted-foreground text-lg leading-relaxed" data-testid="text-journey-p1">
              With years of experience in the digital landscape, I specialize in creating comprehensive solutions
              that bridge the gap between stunning design and powerful functionality. My expertise spans across
              multiple domains, allowing me to deliver end-to-end digital experiences.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed" data-testid="text-journey-p2">
              I'm passionate about staying at the forefront of technology trends and continuously expanding my
              skill set to provide clients with cutting-edge solutions that drive results and exceed expectations.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {expertiseAreas.map((area, index) => (
                <Card key={index} className="p-4" data-testid={`card-expertise-${index}`}>
                  <h4 className="font-semibold text-primary mb-2" data-testid={`text-expertise-title-${index}`}>
                    {area.title}
                  </h4>
                  <p className="text-sm text-muted-foreground" data-testid={`text-expertise-desc-${index}`}>
                    {area.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 gap-6">
              <div className="relative">
                <img
                  src={profileImage}
                  alt="Daacad - Professional Developer"
                  className="rounded-xl shadow-2xl w-full h-80 object-cover animate-float"
                  data-testid="img-profile-about"
                />
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center animate-pulse">
                  <i className="fas fa-code text-xl text-white"></i>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
                  alt="Modern development setup"
                  className="rounded-xl shadow-xl w-full h-64 object-cover"
                  data-testid="img-workspace"
                />
                <div className="absolute -bottom-3 -left-3 w-16 h-16 bg-gradient-to-r from-secondary to-primary rounded-full flex items-center justify-center animate-bounce">
                  <i className="fas fa-laptop-code text-sm text-white"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
