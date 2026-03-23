import { useRef } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Gallery from "@/components/Gallery";
import BookingForm from "@/components/BookingForm";

export default function Index() {
  const bookingRef = useRef<HTMLDivElement>(null);

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onBookClick={scrollToBooking} />
      <HeroSection onBookClick={scrollToBooking} />
      <Gallery />

      {/* Booking Section */}
      <section ref={bookingRef} className="py-24 md:py-32 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="mb-16 max-w-xl opacity-0 animate-fade-up" style={{ animationDelay: "100ms" }}>
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-medium mb-3">
              קביעת תור
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              ספרו לנו על הרעיון שלכם
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              בחרו את אזור הקעקוע על גוף האדם, ציינו את הגודל המשוער
              והעלו תמונות השראה — ניצור איתכם קשר לדיון בפרטים.
            </p>
          </div>
          <BookingForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <span className="font-semibold tracking-[0.2em] uppercase text-foreground">
            INK<span className="text-primary">.</span>Studio
          </span>
          <span>© {new Date().getFullYear()} כל הזכויות שמורות</span>
        </div>
      </footer>
    </div>
  );
}
