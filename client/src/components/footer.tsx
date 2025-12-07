import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Shield, Truck, RefreshCw, Award, Loader2 } from "lucide-react";
import { SiInstagram, SiFacebook, SiPinterest } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

const footerLinks = {
  shop: [
    { name: "All Hats", href: "#gallery" },
    { name: "Fedoras", href: "#gallery" },
    { name: "Bowlers", href: "#gallery" },
    { name: "Flat Caps", href: "#gallery" },
  ],
  support: [
    { name: "Size Guide", href: "#" },
    { name: "Care Instructions", href: "#" },
    { name: "Shipping Info", href: "#" },
    { name: "Returns", href: "#" },
  ],
  company: [
    { name: "Our Story", href: "#story" },
    { name: "Craftsmanship", href: "#craft" },
    { name: "Careers", href: "#" },
    { name: "Contact", href: "#" },
  ],
};

const trustBadges = [
  { icon: Shield, label: "Secure Checkout" },
  { icon: Truck, label: "Free Shipping" },
  { icon: RefreshCw, label: "Easy Returns" },
  { icon: Award, label: "Lifetime Warranty" },
];

const socialLinks = [
  { icon: SiInstagram, label: "Instagram", href: "#" },
  { icon: SiFacebook, label: "Facebook", href: "#" },
  { icon: SiPinterest, label: "Pinterest", href: "#" },
];

interface FooterProps {
  onSubscribe?: (email: string) => Promise<void>;
  isSubscribing?: boolean;
}

export function Footer({ onSubscribe, isSubscribing = false }: FooterProps) {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubscribing) return;
    
    if (onSubscribe) {
      await onSubscribe(email);
    } else {
      toast({
        title: "Thank you for subscribing!",
        description: "You'll receive our latest updates soon.",
      });
    }
    setEmail("");
  };

  return (
    <footer className="bg-primary text-primary-foreground py-16 md:py-20" data-testid="section-footer">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-serif text-2xl mb-4">Crown & Brim</h3>
            <p className="text-primary-foreground/70 text-sm mb-6 leading-relaxed">
              Handcrafted excellence since 1923. Every hat tells a story of tradition,
              quality, and timeless style.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 rounded-md bg-primary-foreground/10 hover-elevate active-elevate-2"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4">Shop</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link, index) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 text-sm hover:text-primary-foreground transition-colors"
                    data-testid={`link-footer-shop-${index}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 text-sm hover:text-primary-foreground transition-colors"
                    data-testid={`link-footer-support-${index}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 text-sm hover:text-primary-foreground transition-colors"
                    data-testid={`link-footer-company-${index}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-12 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="font-serif text-xl mb-2">Join Our Newsletter</h4>
              <p className="text-primary-foreground/70 text-sm">
                Be the first to know about new collections and exclusive offers.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="flex gap-3" data-testid="form-newsletter">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 flex-1 disabled:opacity-50"
                data-testid="input-newsletter-email"
                required
                disabled={isSubscribing}
                aria-label="Email address"
              />
              <Button
                type="submit"
                variant="secondary"
                disabled={isSubscribing || !email}
                data-testid="button-newsletter-subscribe"
                aria-label={isSubscribing ? "Subscribing to newsletter" : "Subscribe to newsletter"}
              >
                {isSubscribing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Subscribing
                  </>
                ) : (
                  "Subscribe"
                )}
              </Button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {trustBadges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 rounded-md bg-primary-foreground/5"
              data-testid={`badge-trust-${index}`}
            >
              <badge.icon className="h-5 w-5 text-primary-foreground/70" />
              <span className="text-sm text-primary-foreground/70">{badge.label}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
          <p data-testid="text-copyright">
            &copy; {new Date().getFullYear()} Crown & Brim. All rights reserved.
          </p>
          <div className="flex gap-6 flex-wrap justify-center">
            <a 
              href="#" 
              className="hover:text-primary-foreground transition-colors"
              data-testid="link-privacy-policy"
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              className="hover:text-primary-foreground transition-colors"
              data-testid="link-terms-of-service"
            >
              Terms of Service
            </a>
            <a 
              href="#" 
              className="hover:text-primary-foreground transition-colors"
              data-testid="link-accessibility"
            >
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
