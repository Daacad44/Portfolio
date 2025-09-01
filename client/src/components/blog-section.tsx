import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@shared/schema";

export default function BlogSection() {
  const { data: posts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
  });

  if (isLoading) {
    return (
      <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="animate-pulse">Loading articles...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-blog-title">
            Latest <span className="gradient-text">Articles</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-blog-subtitle">
            Insights and thoughts on technology, design, and development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts?.slice(0, 3).map((post, index) => (
            <Card key={post.id} className="overflow-hidden card-hover" data-testid={`card-blog-${index}`}>
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
                data-testid={`img-blog-${index}`}
              />
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <Badge variant="secondary" className="text-xs" data-testid={`badge-blog-category-${index}`}>
                    {post.category}
                  </Badge>
                  <span className="ml-auto text-sm text-muted-foreground" data-testid={`text-blog-date-${index}`}>
                    {new Date(post.createdAt!).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2" data-testid={`text-blog-title-${index}`}>
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4" data-testid={`text-blog-excerpt-${index}`}>
                  {post.excerpt}
                </p>
                <Button 
                  variant="link" 
                  className="text-primary hover:text-primary/80 font-medium transition-colors p-0"
                  data-testid={`button-read-more-${index}`}
                >
                  Read More <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all"
            data-testid="button-view-all-articles"
          >
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  );
}
