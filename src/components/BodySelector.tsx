import { useState } from "react";

const BODY_PARTS = [
  // Head - oval
  { id: "head", label: "ראש", d: "M90,8 C90,2 96,0 100,0 C104,0 110,2 110,8 L110,18 C110,24 106,28 100,28 C94,28 90,24 90,18Z" },
  // Neck
  { id: "neck", label: "צוואר", d: "M95,28 L105,28 L107,36 L93,36Z" },
  // Left shoulder + upper arm
  { id: "left-shoulder", label: "כתף שמאל", d: "M68,38 L93,36 L90,42 L82,50 L72,60 L62,56 L60,46Z" },
  // Right shoulder + upper arm
  { id: "right-shoulder", label: "כתף ימין", d: "M107,36 L132,38 L140,46 L138,56 L128,60 L118,50 L110,42Z" },
  // Chest
  { id: "chest", label: "חזה", d: "M82,42 L118,42 L120,68 L80,68Z" },
  // Left upper arm
  { id: "left-upper-arm", label: "זרוע שמאל", d: "M62,56 L72,60 L68,90 L56,88Z" },
  // Right upper arm
  { id: "right-upper-arm", label: "זרוע ימין", d: "M128,60 L138,56 L144,88 L132,90Z" },
  // Stomach / abdomen
  { id: "stomach", label: "בטן", d: "M80,68 L120,68 L118,105 L82,105Z" },
  // Left forearm
  { id: "left-forearm", label: "אמה שמאל", d: "M56,88 L68,90 L64,125 L50,122Z" },
  // Right forearm
  { id: "right-forearm", label: "אמה ימין", d: "M132,90 L144,88 L150,122 L136,125Z" },
  // Left hand
  { id: "left-hand", label: "יד שמאל", d: "M50,122 L64,125 L62,138 L48,135Z" },
  // Right hand
  { id: "right-hand", label: "יד ימין", d: "M136,125 L150,122 L152,135 L138,138Z" },
  // Hip / pelvis
  { id: "hip", label: "מותניים", d: "M82,105 L118,105 L122,120 L78,120Z" },
  // Left thigh
  { id: "left-thigh", label: "ירך שמאל", d: "M78,120 L100,120 L96,175 L76,175Z" },
  // Right thigh
  { id: "right-thigh", label: "ירך ימין", d: "M100,120 L122,120 L124,175 L104,175Z" },
  // Left shin / calf
  { id: "left-shin", label: "שוק שמאל", d: "M76,178 L96,178 L93,235 L78,235Z" },
  // Right shin / calf
  { id: "right-shin", label: "שוק ימין", d: "M104,178 L124,178 L122,235 L107,235Z" },
  // Left foot
  { id: "left-foot", label: "כף רגל שמאל", d: "M74,236 L93,236 L94,248 L72,248Z" },
  // Right foot
  { id: "right-foot", label: "כף רגל ימין", d: "M107,236 L126,236 L128,248 L106,248Z" },
];

interface BodySelectorProps {
  selected: string | null;
  onSelect: (part: string, label: string) => void;
}

export default function BodySelector({ selected, onSelect }: BodySelectorProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  const activePart = BODY_PARTS.find((p) => p.id === (hovered || selected));

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-muted-foreground text-sm uppercase tracking-widest">
        בחרו את אזור הקעקוע
      </p>
      <div className="relative">
        <svg viewBox="40 -5 120 260" className="w-44 h-auto md:w-52">
          {BODY_PARTS.map((part) => (
            <path
              key={part.id}
              d={part.d}
              className={`cursor-pointer transition-all duration-300 stroke-border ${
                selected === part.id
                  ? "fill-primary/30 stroke-primary stroke-[1.5]"
                  : hovered === part.id
                  ? "fill-muted stroke-primary/50 stroke-[1]"
                  : "fill-card stroke-[0.5]"
              }`}
              onClick={() => onSelect(part.id, part.label)}
              onMouseEnter={() => setHovered(part.id)}
              onMouseLeave={() => setHovered(null)}
            />
          ))}
        </svg>
        {activePart && (
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-8 bg-card border border-border px-3 py-1.5 rounded text-xs text-foreground whitespace-nowrap animate-fade-in">
            {activePart.label}
          </div>
        )}
      </div>
    </div>
  );
}
