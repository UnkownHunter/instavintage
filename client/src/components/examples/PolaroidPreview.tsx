import PolaroidPreview from "../PolaroidPreview";

export default function PolaroidPreviewExample() {
  // todo: remove mock functionality
  const sampleImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop";

  return (
    <div className="p-8 bg-background flex items-center justify-center min-h-[500px]">
      <PolaroidPreview
        imageUrl={sampleImage}
        frameId="vintage-cream"
        sizeId="3x3"
      />
    </div>
  );
}
