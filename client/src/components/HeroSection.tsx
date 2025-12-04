import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@assets/generated_images/vintage_polaroid_photos_flatlay.png";

interface HeroSectionProps {
  onGetStarted: () => void;
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section
      className="relative w-full min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden"
      data-testid="section-hero"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto py-32 md:py-40">
        <h1
          className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          data-testid="text-hero-headline"
        >
          Turn Your Memories Into
          <br />
          <span className="text-primary-foreground">Timeless Polaroids</span>
        </h1>

        <p
          className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-body"
          data-testid="text-hero-subheadline"
        >
          Upload your favorite photos and transform them into beautiful,
          high-quality custom Polaroid prints. Choose your size, pick your
          frame, and relive your memories.
        </p>

        <Button
          size="lg"
          className="rounded-full px-10 py-6 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
          onClick={onGetStarted}
          data-testid="button-get-started"
        >
          Create Your Polaroid
        </Button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-white/70" />
        </div>
      </div>
    </section>
  );
}
