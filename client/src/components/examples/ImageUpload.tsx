import { useState } from "react";
import ImageUpload from "../ImageUpload";

export default function ImageUploadExample() {
  const [image, setImage] = useState<string | null>(null);

  return (
    <div className="p-8 bg-background">
      <ImageUpload
        uploadedImage={image}
        onImageUpload={(url) => {
          setImage(url);
          console.log("Image uploaded");
        }}
        onClearImage={() => {
          setImage(null);
          console.log("Image cleared");
        }}
      />
    </div>
  );
}
