import tattoo1 from "@/assets/tattoo-1.jpg";
import tattoo2 from "@/assets/tattoo-2.jpg";
import tattoo3 from "@/assets/tattoo-3.jpg";
import tattoo4 from "@/assets/tattoo-4.jpg";

const works = [
  { src: tattoo1, label: "גאומטרי", style: "Fine Line" },
  { src: tattoo2, label: "בוטני", style: "Botanical" },
  { src: tattoo3, label: "דוטוורק", style: "Dotwork" },
  { src: tattoo4, label: "ריאליזם", style: "Micro Realism" },
];

export default function Gallery() {
  return (
    <section className="py-24 md:py-32 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="mb-12 opacity-0 animate-fade-up" style={{ animationDelay: "100ms" }}>
          <p className="text-xs uppercase tracking-[0.3em] text-primary font-medium mb-3">
            עבודות נבחרות
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            הגלריה שלנו
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {works.map((work, i) => (
            <div
              key={work.style}
              className="group relative aspect-[3/4] rounded overflow-hidden opacity-0 animate-fade-up"
              style={{ animationDelay: `${200 + i * 100}ms` }}
            >
              <img
                src={work.src}
                alt={work.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 right-0 left-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-foreground text-sm font-medium">{work.label}</p>
                <p className="text-muted-foreground text-xs" dir="ltr">{work.style}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
