import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export interface FrameStyle {
  id: string;
  name: string;
  borderColor: string;
  borderWidth: number;
  bgColor: string;
  captionColor: string;
}

// todo: remove mock functionality
export const frameStyles: FrameStyle[] = [
  {
    id: "classic-white",
    name: "Classic White",
    borderColor: "#ffffff",
    borderWidth: 16,
    bgColor: "#ffffff",
    captionColor: "#1a1a1a",
  },
  {
    id: "vintage-cream",
    name: "Vintage Cream",
    borderColor: "#f5f0e8",
    borderWidth: 16,
    bgColor: "#f5f0e8",
    captionColor: "#5c4a3a",
  },
  {
    id: "black-border",
    name: "Black Border",
    borderColor: "#1a1a1a",
    borderWidth: 16,
    bgColor: "#1a1a1a",
    captionColor: "#ffffff",
  },
  {
    id: "wood-frame",
    name: "Wood Frame",
    borderColor: "#8b5a2b",
    borderWidth: 18,
    bgColor: "#a0522d",
    captionColor: "#f5f0e8",
  },
  {
    id: "metallic-silver",
    name: "Metallic Silver",
    borderColor: "#c0c0c0",
    borderWidth: 14,
    bgColor: "#d4d4d4",
    captionColor: "#333333",
  },
  {
    id: "retro-rainbow",
    name: "Retro Rainbow",
    borderColor: "linear-gradient(135deg, #ff6b6b, #ffd93d, #6bcb77, #4d96ff)",
    borderWidth: 16,
    bgColor: "#ffffff",
    captionColor: "#333333",
  },
];

interface FrameSelectorProps {
  selectedFrame: string;
  onSelectFrame: (frameId: string) => void;
}

export default function FrameSelector({
  selectedFrame,
  onSelectFrame,
}: FrameSelectorProps) {
  return (
    <div className="w-full" data-testid="container-frame-selector">
      <h3 className="text-xl font-semibold text-foreground mb-4 font-display" data-testid="text-frame-title">
        Choose Your Frame
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {frameStyles.map((frame) => {
          const isSelected = selectedFrame === frame.id;
          const isGradient = frame.borderColor.includes("gradient");

          return (
            <button
              key={frame.id}
              onClick={() => onSelectFrame(frame.id)}
              className={cn(
                "relative p-3 rounded-xl border-2 transition-all duration-200 hover-elevate active-elevate-2 bg-card",
                isSelected
                  ? "border-primary shadow-lg"
                  : "border-card-border hover:border-primary/50"
              )}
              data-testid={`button-frame-${frame.id}`}
              aria-label={`Select ${frame.name} frame`}
            >
              <div
                className="aspect-[3/4] rounded-lg flex items-center justify-center overflow-hidden"
                style={{
                  background: isGradient ? frame.borderColor : frame.bgColor,
                  padding: "8px",
                }}
              >
                <div
                  className="w-full h-3/4 rounded-sm"
                  style={{
                    backgroundColor: "#d4a574",
                  }}
                />
              </div>

              <p className="text-xs font-medium text-foreground mt-2 text-center truncate" data-testid={`text-frame-name-${frame.id}`}>
                {frame.name}
              </p>

              {isSelected && (
                <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                  <Check className="h-3 w-3 text-primary-foreground" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
