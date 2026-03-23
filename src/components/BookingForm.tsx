import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import BodySelector from "./BodySelector";
import { Upload, X, Check } from "lucide-react";
import { toast } from "sonner";

const SIZES = [
  { id: "small", label: "קטן", desc: "עד 5 ס״מ" },
  { id: "medium", label: "בינוני", desc: "5–15 ס״מ" },
  { id: "large", label: "גדול", desc: "15–30 ס״מ" },
  { id: "xlarge", label: "גדול מאוד", desc: "30+ ס״מ" },
];

export default function BookingForm() {
  const [bodyPart, setBodyPart] = useState<string | null>(null);
  const [bodyLabel, setBodyLabel] = useState("");
  const [size, setSize] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [referenceImages, setReferenceImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const newFiles = Array.from(files).slice(0, 3 - referenceImages.length);
    setReferenceImages((prev) => [...prev, ...newFiles]);
    newFiles.forEach((f) => {
      const reader = new FileReader();
      reader.onload = (e) => setPreviews((prev) => [...prev, e.target?.result as string]);
      reader.readAsDataURL(f);
    });
  };

  const removeImage = (idx: number) => {
    setReferenceImages((prev) => prev.filter((_, i) => i !== idx));
    setPreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bodyPart || !size || !name || !phone) {
      toast.error("אנא מלאו את כל השדות הנדרשים");
      return;
    }
    setSubmitted(true);
    toast.success("!הבקשה נשלחה בהצלחה");
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6 animate-fade-up">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
          <Check className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-semibold">הבקשה התקבלה</h3>
        <p className="text-muted-foreground text-center max-w-md">
          ניצור איתכם קשר תוך 24 שעות לאישור התור ולדיון בפרטים.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          בקשה חדשה
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-12 lg:gap-16">
      {/* Body selector */}
      <div className="flex justify-center">
        <BodySelector
          selected={bodyPart}
          onSelect={(id, label) => {
            setBodyPart(id);
            setBodyLabel(label);
          }}
        />
      </div>

      {/* Form fields */}
      <div className="space-y-8 max-w-lg">
        {bodyPart && (
          <div className="bg-card border border-border rounded p-3 text-sm animate-fade-in">
            אזור: <span className="text-primary font-medium">{bodyLabel}</span>
          </div>
        )}

        {/* Size selection */}
        <div className="space-y-3">
          <Label className="text-xs uppercase tracking-widest text-muted-foreground">גודל</Label>
          <div className="grid grid-cols-2 gap-2">
            {SIZES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSize(s.id)}
                className={`border rounded p-3 text-right transition-all duration-200 active:scale-[0.97] ${
                  size === s.id
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-muted-foreground/30"
                }`}
              >
                <span className="text-sm font-medium block">{s.label}</span>
                <span className="text-xs text-muted-foreground">{s.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Reference photos */}
        <div className="space-y-3">
          <Label className="text-xs uppercase tracking-widest text-muted-foreground">
            תמונות השראה (עד 3)
          </Label>
          <div className="flex gap-3 flex-wrap">
            {previews.map((src, i) => (
              <div key={i} className="relative w-20 h-20 rounded overflow-hidden border border-border group">
                <img src={src} alt="ref" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            {referenceImages.length < 3 && (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-20 h-20 rounded border border-dashed border-muted-foreground/30 flex flex-col items-center justify-center gap-1 text-muted-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span className="text-[10px]">הוסיפו</span>
              </button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>

        {/* Contact info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">שם *</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="השם שלכם"
              className="bg-card border-border"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">טלפון *</Label>
            <Input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="050-000-0000"
              className="bg-card border-border"
              dir="ltr"
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-widest text-muted-foreground">תיאור הרעיון</Label>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="ספרו לנו על הרעיון שלכם, הסגנון, הפרטים..."
            rows={3}
            className="bg-card border-border resize-none"
          />
        </div>

        <Button type="submit" variant="hero" size="lg" className="w-full">
          קבעו תור
        </Button>
      </div>
    </form>
  );
}
