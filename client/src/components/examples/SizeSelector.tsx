import { useState } from "react";
import SizeSelector from "../SizeSelector";

export default function SizeSelectorExample() {
  const [selectedSize, setSelectedSize] = useState("3x3");

  return (
    <div className="p-8 bg-background">
      <SizeSelector
        selectedSize={selectedSize}
        onSelectSize={(sizeId) => {
          setSelectedSize(sizeId);
          console.log(`Size selected: ${sizeId}`);
        }}
      />
    </div>
  );
}
