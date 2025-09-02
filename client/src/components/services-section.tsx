import { Card } from "@/components/ui/card";

const services = [
  {
    title: "Web Development",
    icon: "fas fa-laptop-code",
    description: "Custom websites and web applications built with modern technologies and best practices.",
    features: [
      { text: "Responsive Design", icon: "fas fa-mobile-alt" },
      { text: "Performance Optimization", icon: "fas fa-tachometer-alt" },
      { text: "SEO Friendly", icon: "fas fa-search" }
    ],
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "Mobile App Development",
    icon: "fas fa-mobile-alt",
    description: "Native and cross-platform mobile applications for iOS and Android platforms.",
    features: [
      { text: "React Native", icon: "fab fa-react" },
      { text: "Flutter Development", icon: "fas fa-bird" },
      { text: "App Store Deployment", icon: "fas fa-rocket" }
    ],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "UI/UX Design",
    icon: "fas fa-paint-brush",
    description: "User-centered design solutions that create engaging and intuitive experiences.",
    features: [
      { text: "User Research", icon: "fas fa-users" },
      { text: "Wireframing & Prototyping", icon: "fas fa-drafting-compass" },
      { text: "Design Systems", icon: "fas fa-palette" }
    ],
    gradient: "from-green-500 to-teal-500"
  },
  {
    title: "Graphic & Video Editing",
    icon: "fas fa-video",
    description: "Creative visual content that communicates your brand message effectively.",
    features: [
      { text: "Brand Identity Design", icon: "fas fa-trademark" },
      { text: "Motion Graphics", icon: "fas fa-play-circle" },
      { text: "Video Production", icon: "fas fa-film" }
    ],
    gradient: "from-red-500 to-orange-500"
  },
  {
    title: "Content & CV Writing",
    icon: "fas fa-pen-fancy",
    description: "Professional content creation and CV writing services that get results.",
    features: [
      { text: "SEO Content Writing", icon: "fas fa-edit" },
      { text: "Professional CV Design", icon: "fas fa-file-alt" },
      { text: "Technical Documentation", icon: "fas fa-book" }
    ],
    gradient: "from-indigo-500 to-purple-500"
  },
  {
    title: "IT Consultancy",
    icon: "fas fa-cogs",
    description: "Strategic technology consulting to help businesses make informed decisions.",
    features: [
      { text: "Technology Assessment", icon: "fas fa-chart-line" },
      { text: "Digital Transformation", icon: "fas fa-digital-tachograph" },
      { text: "Project Management", icon: "fas fa-tasks" }
    ],
    gradient: "from-yellow-500 to-red-500"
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
            <Card key={index} className="p-8 card-hover bg-gradient-to-br from-background to-muted/30 border-2 border-primary/10 animate-fade-in-up" data-testid={`card-service-${index}`}>
              <div className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-full flex items-center justify-center mb-6 animate-pulse`}>
                <i className={`${service.icon} text-2xl text-white`}></i>
              </div>
              <h3 className="text-xl font-semibold mb-4" data-testid={`text-service-title-${index}`}>
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6" data-testid={`text-service-desc-${index}`}>
                {service.description}
              </p>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {service.features.map((feature, featureIndex) => (
                  <li 
                    key={featureIndex} 
                    className="flex items-center hover:text-primary transition-colors duration-300"
                    data-testid={`text-service-feature-${index}-${featureIndex}`}
                  >
                    <i className={`${feature.icon} text-primary mr-3 tech-icon`}></i>
                    {feature.text}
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
