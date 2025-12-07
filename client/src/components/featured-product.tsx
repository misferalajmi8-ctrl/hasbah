import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import featuredMain from "@assets/stock_images/elegant_fedora_hat_p_106d96f1.jpg";
import featuredAlt1 from "@assets/stock_images/elegant_fedora_hat_p_0a034125.jpg";
import featuredAlt2 from "@assets/stock_images/elegant_fedora_hat_p_0b0bf3f3.jpg";
import featuredAlt3 from "@assets/stock_images/elegant_fedora_hat_p_58710947.jpg";

const thumbnails = [featuredMain, featuredAlt1, featuredAlt2, featuredAlt3];

export function FeaturedProduct() {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <section
      className="py-16 md:py-24 bg-card"
      data-testid="section-featured"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
          <div className="space-y-4">
            <div className="aspect-square rounded-md overflow-hidden bg-muted">
              <img
                src={thumbnails[selectedImage]}
                alt="The Signature Fedora"
                className="w-full h-full object-cover"
                data-testid="img-featured-main"
              />
            </div>
            <div className="flex gap-3">
              {thumbnails.map((thumb, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-md overflow-hidden border-2 transition-colors ${
                    selectedImage === index
                      ? "border-primary"
                      : "border-transparent hover:border-muted-foreground/30"
                  }`}
                  data-testid={`button-thumbnail-${index}`}
                >
                  <img
                    src={thumb}
                    alt={`Angle ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:pt-8">
            <div>
              <Badge variant="secondary" className="mb-4">
                Signature Collection
              </Badge>
              <h2
                className="font-serif text-3xl md:text-4xl lg:text-5xl mb-3"
                data-testid="text-featured-name"
              >
                The Signature Fedora
              </h2>
              <p
                className="text-2xl md:text-3xl font-medium"
                data-testid="text-featured-price"
              >
                $385
              </p>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed" data-testid="text-featured-description">
              Our flagship piece embodies a century of craftsmanship. Hand-blocked from the finest
              beaver felt and finished with a genuine leather sweatband, this fedora represents
              the pinnacle of hat-making artistry.
            </p>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Materials</h4>
                <p className="text-muted-foreground">
                  100% Beaver Felt, Genuine Leather Sweatband, Grosgrain Ribbon
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2">Available Sizes</h4>
                <div className="flex flex-wrap gap-2">
                  {["S", "M", "L", "XL"].map((size) => (
                    <Badge
                      key={size}
                      variant="outline"
                      className="px-4 py-1"
                      data-testid={`badge-size-${size}`}
                    >
                      {size}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Care Instructions</h4>
                <p className="text-muted-foreground text-sm">
                  Store in a cool, dry place. Brush gently with a soft hat brush. 
                  Professional cleaning recommended.
                </p>
              </div>
            </div>

            <Button className="w-full md:w-auto px-12 py-6 text-lg" data-testid="button-add-to-cart">
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
