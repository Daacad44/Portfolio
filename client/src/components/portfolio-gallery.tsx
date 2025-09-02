import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const categories = ["All", "Web Design", "UI/UX", "Graphics"];

const galleryItems = [
  {
    id: 1,
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Modern web design with clean typography",
    icon: "fas fa-laptop-code"
  },
  {
    id: 2,
    category: "UI/UX",
    image: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Mobile app interface design",
    icon: "fas fa-mobile-alt"
  },
  {
    id: 3,
    category: "Graphics",
    image: "https://images.unsplash.com/photo-1561736778-92e52a7769ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Brand identity design",
    icon: "fas fa-paint-brush"
  },
  {
    id: 4,
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Dashboard UI design",
    icon: "fas fa-chart-line"
  },
  {
    id: 5,
    category: "Graphics",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Creative poster design",
    icon: "fas fa-image"
  },
  {
    id: 6,
    category: "UI/UX",
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Website wireframes and prototypes",
    icon: "fas fa-drafting-compass"
  },
];

export default function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = galleryItems.filter(
    (item) => selectedCategory === "All" || item.category === selectedCategory
  );

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-portfolio-title">
            Portfolio <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-portfolio-subtitle">
            Visual showcase of creative work across different disciplines
          </p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="bg-muted rounded-lg p-1 flex space-x-1">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="text-sm font-medium"
                data-testid={`button-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <Card 
              key={item.id} 
              className="aspect-square overflow-hidden card-hover cursor-pointer relative group animate-scale-in"
              data-testid={`card-gallery-item-${index}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                data-testid={`img-gallery-${index}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex items-center space-x-2">
                    <i className={`${item.icon} text-lg`}></i>
                    <span className="text-sm font-medium">{item.category}</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-10 h-10 bg-primary/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                <i className="fas fa-expand-alt text-white text-sm"></i>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
