import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { frameStyles, type FrameStyle } from "@shared/schema";

export { frameStyles, type FrameStyle };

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
