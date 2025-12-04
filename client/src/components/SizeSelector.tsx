import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export interface PolaroidSize {
  id: string;
  label: string;
  dimensions: string;
  price: number;
  aspectRatio: number;
}

// todo: remove mock functionality
export const polaroidSizes: PolaroidSize[] = [
  { id: "2x2", label: "2x2", dimensions: '2" x 2"', price: 3.99, aspectRatio: 1 },
  { id: "2.5x2.5", label: "2.5x2.5", dimensions: '2.5" x 2.5"', price: 4.99, aspectRatio: 1 },
  { id: "3x3", label: "3x3", dimensions: '3" x 3"', price: 5.99, aspectRatio: 1 },
  { id: "2x3", label: "2x3", dimensions: '2" x 3"', price: 4.49, aspectRatio: 0.67 },
];

interface SizeSelectorProps {
  selectedSize: string;
  onSelectSize: (sizeId: string) => void;
}

export default function SizeSelector({
  selectedSize,
  onSelectSize,
}: SizeSelectorProps) {
  return (
    <div className="w-full" data-testid="container-size-selector">
      <h3 className="text-xl font-semibold text-foreground mb-4 font-display" data-testid="text-size-title">
        Select Size
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {polaroidSizes.map((size) => {
          const isSelected = selectedSize === size.id;

          return (
            <button
              key={size.id}
              onClick={() => onSelectSize(size.id)}
              className={cn(
                "relative p-4 rounded-xl border-2 transition-all duration-200 hover-elevate active-elevate-2 bg-card",
                isSelected
                  ? "border-primary shadow-lg"
                  : "border-card-border hover:border-primary/50"
              )}
              data-testid={`button-size-${size.id}`}
              aria-label={`Select ${size.label} size`}
            >
              <div className="flex flex-col items-center gap-2">
                <div
                  className="bg-muted rounded-sm flex items-center justify-center"
                  style={{
                    width: size.aspectRatio < 1 ? "40px" : "50px",
                    height: size.aspectRatio < 1 ? "60px" : "50px",
                  }}
                >
                  <div
                    className="bg-primary/20 rounded-sm"
                    style={{
                      width: "70%",
                      height: "60%",
                    }}
                  />
                </div>

                <div className="text-center">
                  <p className="text-lg font-semibold text-foreground" data-testid={`text-size-label-${size.id}`}>
                    {size.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{size.dimensions}</p>
                  <p className="text-sm font-medium text-primary mt-1" data-testid={`text-size-price-${size.id}`}>
                    ${size.price.toFixed(2)}
                  </p>
                </div>
              </div>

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
