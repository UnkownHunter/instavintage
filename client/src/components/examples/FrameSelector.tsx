import { useState } from "react";
import FrameSelector from "../FrameSelector";

export default function FrameSelectorExample() {
  const [selectedFrame, setSelectedFrame] = useState("classic-white");

  return (
    <div className="p-8 bg-background">
      <FrameSelector
        selectedFrame={selectedFrame}
        onSelectFrame={(frameId) => {
          setSelectedFrame(frameId);
          console.log(`Frame selected: ${frameId}`);
        }}
      />
    </div>
  );
}
