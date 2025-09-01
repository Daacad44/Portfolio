import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const categories = ["All", "Web Design", "UI/UX", "Graphics"];

const galleryItems = [
  {
    id: 1,
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Modern web design with clean typography"
  },
  {
    id: 2,
    category: "UI/UX",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Mobile app interface design"
  },
  {
    id: 3,
    category: "Graphics",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Brand identity design"
  },
  {
    id: 4,
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Dashboard UI design"
  },
  {
    id: 5,
    category: "Graphics",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Creative poster design"
  },
  {
    id: 6,
    category: "UI/UX",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Website wireframes and prototypes"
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
              className="aspect-square overflow-hidden card-hover cursor-pointer"
              data-testid={`card-gallery-item-${index}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover"
                data-testid={`img-gallery-${index}`}
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
