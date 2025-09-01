import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "CEO, TechStart Inc.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
    rating: 5,
    content: "Daacad delivered an exceptional website that exceeded our expectations. The design is modern, functional, and perfectly represents our brand. Highly recommended!",
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "Product Manager, InnovateCorp",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
    rating: 5,
    content: "The mobile app development service was outstanding. Daacad understood our requirements perfectly and delivered a user-friendly app that our customers love.",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    position: "Creative Director, BrandStudio",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
    rating: 5,
    content: "Professional, creative, and reliable. Daacad helped us rebrand our company with stunning visuals and a cohesive design strategy that resonated with our audience.",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-testimonials-title">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-testimonials-subtitle">
            What clients say about working with me
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={testimonial.id} className="p-8 min-h-[200px] flex flex-col justify-between" data-testid={`card-testimonial-${index}`}>
              <div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      data-testid={`star-rating-${index}-${i}`}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6" data-testid={`text-testimonial-content-${index}`}>
                  "{testimonial.content}"
                </p>
              </div>
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={`${testimonial.name} testimonial`}
                  className="w-12 h-12 rounded-full mr-4"
                  data-testid={`img-testimonial-${index}`}
                />
                <div>
                  <p className="font-semibold" data-testid={`text-testimonial-name-${index}`}>
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-position-${index}`}>
                    {testimonial.position}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
