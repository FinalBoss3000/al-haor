import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-tattoo.jpg";

interface HeroProps {
  onBookClick: () => void;
}

export default function HeroSection({ onBookClick }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="אמן קעקועים בעבודה"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
      </div>

      <div className="relative z-10 container mx-auto px-6 pb-20 pt-40">
        <div
          className="max-w-2xl space-y-6 opacity-0 animate-fade-up"
          style={{ animationDelay: "200ms" }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary font-medium">
            סטודיו לקעקועים מקצועי
          </p>
          <h1 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight">
            אמנות<br />על העור
          </h1>
          <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
            גישה אישית לכל פרויקט. יוצרים עבודות ייחודיות
            שמספרות את הסיפור שלכם.
          </p>
          <Button variant="hero" size="lg" onClick={onBookClick}>
            קבעו תור
          </Button>
        </div>
      </div>
    </section>
  );
}
