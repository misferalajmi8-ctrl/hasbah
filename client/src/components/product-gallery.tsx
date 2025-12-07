import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import type { Product } from "@shared/schema";

import hat1 from "@assets/stock_images/elegant_fedora_hat_p_106d96f1.jpg";
import hat2 from "@assets/stock_images/elegant_fedora_hat_p_0a034125.jpg";
import hat3 from "@assets/stock_images/elegant_fedora_hat_p_0b0bf3f3.jpg";
import hat4 from "@assets/stock_images/elegant_fedora_hat_p_58710947.jpg";
import hat5 from "@assets/stock_images/elegant_fedora_hat_p_abca39f9.jpg";
import hat6 from "@assets/stock_images/elegant_fedora_hat_p_e86ab426.jpg";
import hat7 from "@assets/stock_images/elegant_fedora_hat_p_8bd6de76.jpg";
import hat8 from "@assets/stock_images/elegant_fedora_hat_p_371a13fe.jpg";

const imageMap: Record<string, string> = {
  "hat1": hat1,
  "hat2": hat2,
  "hat3": hat3,
  "hat4": hat4,
  "hat5": hat5,
  "hat6": hat6,
  "hat7": hat7,
  "hat8": hat8,
};

const staticProducts = [
  { id: "1", name: "The Classic Fedora", price: 285, category: "Fedora", imageUrl: hat1 },
  { id: "2", name: "Midnight Bowler", price: 320, category: "Bowler", imageUrl: hat2 },
  { id: "3", name: "Heritage Trilby", price: 245, category: "Trilby", imageUrl: hat3 },
  { id: "4", name: "Artisan Panama", price: 395, category: "Panama", imageUrl: hat4 },
  { id: "5", name: "Vintage Newsboy", price: 195, category: "Newsboy", imageUrl: hat5 },
  { id: "6", name: "Executive Homburg", price: 450, category: "Homburg", imageUrl: hat6 },
  { id: "7", name: "Dapper Derby", price: 275, category: "Derby", imageUrl: hat7 },
  { id: "8", name: "Country Flat Cap", price: 165, category: "Flat Cap", imageUrl: hat8 },
];

interface ProductGalleryProps {
  products?: Product[];
  isLoading?: boolean;
  onProductClick?: (product: Product) => void;
}

export function ProductGallery({ products, isLoading, onProductClick }: ProductGalleryProps) {
  const displayProducts = products && products.length > 0 
    ? products.map((p, index) => ({
        ...p,
        imageUrl: imageMap[p.imageUrl] || staticProducts[index]?.imageUrl || hat1
      }))
    : staticProducts;

  return (
    <section
      id="gallery"
      className="py-16 md:py-24 bg-background"
      data-testid="section-gallery"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2
            className="font-serif text-4xl md:text-5xl mb-4"
            data-testid="text-gallery-title"
          >
            Our Collection
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Each piece is meticulously crafted by master artisans using time-honored techniques
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="aspect-square bg-muted" />
                <div className="p-4 space-y-2">
                  <div className="h-5 bg-muted rounded w-3/4" />
                  <div className="h-4 bg-muted rounded w-1/4" />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {displayProducts.map((product) => (
              <Card
                key={product.id}
                className="group overflow-visible hover-elevate active-elevate-2 cursor-pointer transition-all duration-300"
                onClick={() => onProductClick?.(product as Product)}
                data-testid={`card-product-${product.id}`}
              >
                <div className="relative aspect-square overflow-hidden rounded-t-md">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    data-testid={`img-product-${product.id}`}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <Button
                      size="icon"
                      variant="secondary"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm"
                      data-testid={`button-quickview-${product.id}`}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="p-4">
                  <h3
                    className="font-serif text-lg md:text-xl mb-1"
                    data-testid={`text-product-name-${product.id}`}
                  >
                    {product.name}
                  </h3>
                  <p
                    className="text-muted-foreground font-medium"
                    data-testid={`text-product-price-${product.id}`}
                  >
                    ${product.price}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
