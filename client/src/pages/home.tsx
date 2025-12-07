import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { ProductGallery } from "@/components/product-gallery";
import { FeaturedProduct } from "@/components/featured-product";
import { BrandStory } from "@/components/brand-story";
import { Craftsmanship } from "@/components/craftsmanship";
import { Footer } from "@/components/footer";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@shared/schema";

export default function Home() {
  const { toast } = useToast();
  
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      return apiRequest("POST", "/api/newsletter", { email });
    },
    onSuccess: () => {
      toast({
        title: "Thank you for subscribing!",
        description: "You'll receive our latest updates soon.",
      });
    },
    onError: (error: Error) => {
      if (error.message.includes("already subscribed")) {
        toast({
          title: "Already subscribed",
          description: "This email is already on our list.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Something went wrong",
          description: "Please try again later.",
          variant: "destructive",
        });
      }
    },
  });

  const handleProductClick = (product: Product) => {
    const element = document.querySelector("#gallery");
    if (element) {
      toast({
        title: product.name,
        description: `$${product.price} - ${product.category}`,
      });
    }
  };

  const handleSubscribe = async (email: string) => {
    await newsletterMutation.mutateAsync(email);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <ProductGallery
          products={products}
          isLoading={isLoading}
          onProductClick={handleProductClick}
        />
        <FeaturedProduct />
        <BrandStory />
        <Craftsmanship />
      </main>
      <Footer
        onSubscribe={handleSubscribe}
        isSubscribing={newsletterMutation.isPending}
      />
    </div>
  );
}
