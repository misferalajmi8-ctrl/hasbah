import { Button } from "@/components/ui/button";
import heroImage from "@assets/stock_images/man_wearing_stylish__a9b9096b.jpg";

export function Hero() {
  const scrollToGallery = () => {
    const element = document.querySelector("#gallery");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      data-testid="section-hero"
      className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      <div className="relative z-10 text-center px-6 md:px-8 max-w-4xl mx-auto">
        <h1
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight"
          data-testid="text-hero-title"
        >
          Crown & Brim
        </h1>
        <p
          className="font-sans text-xl md:text-2xl text-white/90 mb-10 tracking-wide"
          data-testid="text-hero-tagline"
        >
          Handcrafted Heritage Since 1923
        </p>
        <Button
          onClick={scrollToGallery}
          className="bg-white/20 backdrop-blur-md !text-white border border-white/30 px-8 py-6 text-lg font-medium hover:bg-white/30"
          variant="outline"
          data-testid="button-hero-cta"
        >
          Explore Collection
        </Button>
      </div>
    </section>
  );
}
