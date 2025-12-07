import heritageImage from "@assets/stock_images/vintage_hat_making_w_0e61c72e.jpg";

const milestones = [
  { year: "1923", event: "Founded in New York by master hatter Edmund Crown" },
  { year: "1956", event: "Opened our flagship atelier on Fifth Avenue" },
  { year: "1989", event: "Recognized by the Craft Heritage Foundation" },
  { year: "2023", event: "Celebrating 100 years of exceptional craftsmanship" },
];

export function BrandStory() {
  return (
    <section
      id="story"
      className="py-16 md:py-24 bg-background"
      data-testid="section-story"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-3 space-y-8">
            <h2
              className="font-serif text-4xl md:text-5xl"
              data-testid="text-story-title"
            >
              Our Heritage
            </h2>

            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                For a century, Crown & Brim has stood as a beacon of excellence in the world
                of fine headwear. What began as a small workshop in the heart of New York has
                grown into a revered institution, yet our commitment to handcrafted quality
                remains unchanged.
              </p>

              <blockquote
                className="border-l-4 border-primary pl-6 my-8 italic text-xl md:text-2xl font-serif"
                data-testid="text-story-quote"
              >
                "A hat is not merely an accessory—it is a statement of character, a crown for
                the modern gentleman."
                <footer className="text-base font-sans not-italic text-muted-foreground mt-2">
                  — Edmund Crown, Founder
                </footer>
              </blockquote>

              <p className="text-muted-foreground leading-relaxed">
                Every Crown & Brim creation carries forward the legacy of our founder's vision.
                We believe that true luxury lies not in ostentation, but in the quiet confidence
                of impeccable craftsmanship. Our artisans, many of whom trained under masters
                who themselves learned from our original workshop team, bring generations of
                knowledge to each piece they create.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Today, we continue to honor tradition while embracing innovation. Our hats
                grace the heads of discerning individuals who appreciate the difference that
                handcrafted excellence makes—a difference you can see in every stitch, feel
                in every fiber, and wear with pride for a lifetime.
              </p>
            </div>

            <div className="pt-8">
              <h3 className="font-serif text-2xl mb-6">Our Journey</h3>
              <div className="space-y-4">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className="flex gap-6 items-start"
                    data-testid={`milestone-${index}`}
                  >
                    <span className="font-serif text-xl md:text-2xl text-primary font-medium min-w-[80px]">
                      {milestone.year}
                    </span>
                    <span className="text-muted-foreground pt-1">{milestone.event}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <div className="aspect-[4/5] rounded-md overflow-hidden">
                <img
                  src={heritageImage}
                  alt="Vintage Crown & Brim workshop"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  data-testid="img-heritage"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-3 text-center">
                The original Crown & Brim workshop, circa 1928
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
