import { useCallback, useState } from "react";
import { Upload, Image as ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageUploadProps {
  onImageUpload: (imageUrl: string) => void;
  uploadedImage: string | null;
  onClearImage: () => void;
}

export default function ImageUpload({
  onImageUpload,
  uploadedImage,
  onClearImage,
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        const file = files[0];
        if (file.type.startsWith("image/")) {
          const reader = new FileReader();
          reader.onload = (event) => {
            if (event.target?.result) {
              onImageUpload(event.target.result as string);
            }
          };
          reader.readAsDataURL(file);
        }
      }
    },
    [onImageUpload]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        const file = files[0];
        if (file.type.startsWith("image/")) {
          const reader = new FileReader();
          reader.onload = (event) => {
            if (event.target?.result) {
              onImageUpload(event.target.result as string);
            }
          };
          reader.readAsDataURL(file);
        }
      }
    },
    [onImageUpload]
  );

  if (uploadedImage) {
    return (
      <div className="relative w-full max-w-md mx-auto" data-testid="container-uploaded-image">
        <div className="relative rounded-2xl overflow-hidden shadow-xl">
          <img
            src={uploadedImage}
            alt="Uploaded preview"
            className="w-full h-auto object-cover"
            data-testid="img-uploaded-preview"
          />
          <Button
            size="icon"
            variant="destructive"
            className="absolute top-3 right-3"
            onClick={onClearImage}
            data-testid="button-clear-image"
            aria-label="Remove image"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full max-w-xl mx-auto min-h-96 border-2 border-dashed rounded-2xl transition-all duration-300 flex flex-col items-center justify-center p-8 ${
        isDragging
          ? "border-primary bg-primary/5"
          : "border-muted-foreground/30 hover:border-primary/50"
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      data-testid="dropzone-upload"
    >
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
          {isDragging ? (
            <ImageIcon className="h-12 w-12 text-primary" />
          ) : (
            <Upload className="h-12 w-12 text-muted-foreground" />
          )}
        </div>

        <div>
          <h3 className="text-xl font-semibold text-foreground mb-2" data-testid="text-upload-title">
            Drop your photo here
          </h3>
          <p className="text-muted-foreground text-sm">
            or click to browse from your device
          </p>
        </div>

        <label>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileInput}
            data-testid="input-file-upload"
          />
          <Button variant="secondary" className="cursor-pointer" asChild>
            <span data-testid="button-browse-files">Browse Files</span>
          </Button>
        </label>

        <p className="text-xs text-muted-foreground mt-2">
          Supports: JPG, PNG, WEBP (Max 10MB)
        </p>
      </div>
    </div>
  );
}
