import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Gem, Scissors, Award } from "lucide-react";
import materialsImage from "@assets/stock_images/premium_leather_mate_be63f20e.jpg";
import processImage from "@assets/stock_images/artisan_craftsman_wo_c5abeaa0.jpg";
import qualityImage from "@assets/stock_images/quality_control_insp_d92117fa.jpg";

const craftCards = [
  {
    icon: Gem,
    title: "Premium Materials",
    description:
      "We source only the finest materials from trusted suppliers around the world. Our beaver felt comes from sustainable sources in Canada, our leather from family-run tanneries in Italy, and our silks from heritage mills in England.",
    image: materialsImage,
  },
  {
    icon: Scissors,
    title: "Artisan Process",
    description:
      "Each hat passes through over 30 hands during its creation. From the initial blocking to the final brushing, our master craftsmen employ techniques passed down through generations, taking up to 40 hours to complete a single piece.",
    image: processImage,
  },
  {
    icon: Award,
    title: "Quality Guarantee",
    description:
      "We stand behind every hat we create with a lifetime craftsmanship guarantee. Should any manufacturing defect ever arise, we will repair or replace your hat at no cost. This is our promise of enduring quality.",
    image: qualityImage,
  },
];

export function Craftsmanship() {
  return (
    <section
      id="craft"
      className="py-16 md:py-24 bg-card"
      data-testid="section-craft"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2
            className="font-serif text-4xl md:text-5xl mb-4"
            data-testid="text-craft-title"
          >
            The Art of Making
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From raw materials to finished masterpiece, every step reflects our
            unwavering commitment to excellence
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {craftCards.map((card, index) => (
            <Card
              key={index}
              className="overflow-visible group"
              data-testid={`card-craft-${index}`}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-t-md">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  data-testid={`img-craft-${index}`}
                />
              </div>
              <CardHeader className="flex flex-row items-center gap-3 pb-2">
                <div className="p-2 rounded-md bg-primary/10">
                  <card.icon className="h-5 w-5 text-primary" />
                </div>
                <h3
                  className="font-serif text-xl md:text-2xl"
                  data-testid={`text-craft-title-${index}`}
                >
                  {card.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
