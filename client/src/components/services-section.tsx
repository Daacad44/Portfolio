import { Card } from "@/components/ui/card";
import {
  Monitor, Smartphone, Palette, Video, PenTool, Settings,
  Zap, Search, Users, Compass, Layers, PlayCircle,
  FileText, Edit, BookOpen, TrendingUp, Cpu, CheckSquare
} from "lucide-react";
import { SiReact, SiFlutter } from "react-icons/si";

const services = [
  {
    title: "Web Development",
    icon: Monitor,
    description: "Custom websites and web applications built with modern technologies and best practices.",
    features: [
      { text: "Responsive Design", icon: Smartphone },
      { text: "Performance Optimization", icon: Zap },
      { text: "SEO Friendly", icon: Search }
    ],
    gradient: "from-blue-500 to-cyan-500 dark:from-blue-600 dark:to-cyan-600"
  },
  {
    title: "Mobile App Development",
    icon: Smartphone,
    description: "Native and cross-platform mobile applications for iOS and Android platforms.",
    features: [
      { text: "React Native", icon: SiReact },
      { text: "Flutter Development", icon: SiFlutter },
      { text: "App Store Deployment", icon: PlayCircle }
    ],
    gradient: "from-purple-500 to-pink-500 dark:from-purple-600 dark:to-pink-600"
  },
  {
    title: "UI/UX Design",
    icon: Palette,
    description: "User-centered design solutions that create engaging and intuitive experiences.",
    features: [
      { text: "User Research", icon: Users },
      { text: "Wireframing & Prototyping", icon: Compass },
      { text: "Design Systems", icon: Layers }
    ],
    gradient: "from-green-500 to-teal-500 dark:from-green-600 dark:to-teal-600"
  },
  {
    title: "Graphic & Video Editing",
    icon: Video,
    description: "Creative visual content that communicates your brand message effectively.",
    features: [
      { text: "Brand Identity Design", icon: Palette },
      { text: "Motion Graphics", icon: PlayCircle },
      { text: "Video Production", icon: Video }
    ],
    gradient: "from-red-500 to-orange-500 dark:from-red-600 dark:to-orange-600"
  },
  {
    title: "Content & CV Writing",
    icon: PenTool,
    description: "Professional content creation and CV writing services that get results.",
    features: [
      { text: "SEO Content Writing", icon: Edit },
      { text: "Professional CV Design", icon: FileText },
      { text: "Technical Documentation", icon: BookOpen }
    ],
    gradient: "from-indigo-500 to-purple-500 dark:from-indigo-600 dark:to-purple-600"
  },
  {
    title: "IT Consultancy",
    icon: Settings,
    description: "Strategic technology consulting to help businesses make informed decisions.",
    features: [
      { text: "Technology Assessment", icon: TrendingUp },
      { text: "Digital Transformation", icon: Cpu },
      { text: "Project Management", icon: CheckSquare }
    ],
    gradient: "from-yellow-500 to-red-500 dark:from-yellow-600 dark:to-red-600"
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
              <div className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-full flex items-center justify-center mb-6 skill-category-icon`}>
                <service.icon className="w-8 h-8 text-white animate-pulse-slow" />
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
                    <feature.icon className="text-primary mr-3 w-4 h-4 tech-icon" />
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
