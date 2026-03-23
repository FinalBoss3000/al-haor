interface NavbarProps {
  onBookClick: () => void;
}

export default function Navbar({ onBookClick }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-14 flex items-center justify-between">
        <span className="text-sm font-semibold tracking-[0.2em] uppercase">
          INK<span className="text-primary">.</span>Studio
        </span>
        <button
          onClick={onBookClick}
          className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
        >
          קבעו תור
        </button>
      </div>
    </nav>
  );
}
