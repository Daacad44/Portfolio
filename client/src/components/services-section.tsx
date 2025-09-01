import { Card } from "@/components/ui/card";

const services = [
  {
    title: "Web Development",
    icon: "fas fa-code",
    description: "Custom websites and web applications built with modern technologies and best practices.",
    features: ["Responsive Design", "Performance Optimization", "SEO Friendly"],
  },
  {
    title: "Mobile App Development",
    icon: "fas fa-mobile-alt",
    description: "Native and cross-platform mobile applications for iOS and Android platforms.",
    features: ["React Native", "Flutter Development", "App Store Deployment"],
  },
  {
    title: "UI/UX Design",
    icon: "fas fa-paint-brush",
    description: "User-centered design solutions that create engaging and intuitive experiences.",
    features: ["User Research", "Wireframing & Prototyping", "Design Systems"],
  },
  {
    title: "Graphic & Video Editing",
    icon: "fas fa-video",
    description: "Creative visual content that communicates your brand message effectively.",
    features: ["Brand Identity Design", "Motion Graphics", "Video Production"],
  },
  {
    title: "Content & CV Writing",
    icon: "fas fa-pen-fancy",
    description: "Professional content creation and CV writing services that get results.",
    features: ["SEO Content Writing", "Professional CV Design", "Technical Documentation"],
  },
  {
    title: "IT Consultancy",
    icon: "fas fa-cogs",
    description: "Strategic technology consulting to help businesses make informed decisions.",
    features: ["Technology Assessment", "Digital Transformation", "Project Management"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-services-title">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-subtitle">
            Comprehensive digital solutions tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="p-8 card-hover" data-testid={`card-service-${index}`}>
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mb-6">
                <i className={`${service.icon} text-2xl text-white`}></i>
              </div>
              <h3 className="text-xl font-semibold mb-4" data-testid={`text-service-title-${index}`}>
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6" data-testid={`text-service-desc-${index}`}>
                {service.description}
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {service.features.map((feature, featureIndex) => (
                  <li 
                    key={featureIndex} 
                    className="flex items-center"
                    data-testid={`text-service-feature-${index}-${featureIndex}`}
                  >
                    <i className="fas fa-check text-primary mr-2"></i>
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
