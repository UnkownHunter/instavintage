import { frameStyles, type FrameStyle } from "./FrameSelector";
import { polaroidSizes, type PolaroidSize } from "./SizeSelector";

interface PolaroidPreviewProps {
  imageUrl: string;
  frameId: string;
  sizeId: string;
}

export default function PolaroidPreview({
  imageUrl,
  frameId,
  sizeId,
}: PolaroidPreviewProps) {
  const frame = frameStyles.find((f) => f.id === frameId) || frameStyles[0];
  const size = polaroidSizes.find((s) => s.id === sizeId) || polaroidSizes[2];
  const isGradient = frame.borderColor.includes("gradient");

  const baseWidth = 280;
  const scaleFactor = size.id === "2x2" ? 0.7 : size.id === "2.5x2.5" ? 0.85 : size.id === "2x3" ? 0.8 : 1;
  const width = baseWidth * scaleFactor;
  const photoHeight = size.aspectRatio < 1 ? width * 1.5 : width;

  return (
    <div
      className="flex flex-col items-center justify-center"
      data-testid="container-polaroid-preview"
    >
      <div
        className="relative shadow-2xl transition-transform duration-300 hover:scale-105"
        style={{
          transform: "rotate(-2deg)",
        }}
      >
        <div
          className="rounded-sm"
          style={{
            background: isGradient ? frame.borderColor : frame.bgColor,
            padding: `${frame.borderWidth}px`,
            paddingBottom: `${frame.borderWidth * 3}px`,
          }}
        >
          <div
            className="overflow-hidden rounded-sm"
            style={{
              width: `${width}px`,
              height: `${photoHeight}px`,
            }}
          >
            <img
              src={imageUrl}
              alt="Polaroid preview"
              className="w-full h-full object-cover"
              data-testid="img-polaroid-preview"
            />
          </div>

          <div
            className="mt-3 text-center font-accent text-sm italic"
            style={{ color: frame.captionColor }}
            data-testid="text-polaroid-caption"
          >
            {size.dimensions} - {frame.name}
          </div>
        </div>
      </div>

      <p className="text-muted-foreground text-sm mt-6" data-testid="text-preview-label">
        Live Preview
      </p>
    </div>
  );
}
