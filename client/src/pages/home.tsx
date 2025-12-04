import { useState, useRef, useCallback } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ImageUpload from "@/components/ImageUpload";
import FrameSelector from "@/components/FrameSelector";
import SizeSelector from "@/components/SizeSelector";
import PolaroidPreview from "@/components/PolaroidPreview";
import Cart, { type CartItem } from "@/components/Cart";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Plus, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedFrame, setSelectedFrame] = useState("classic-white");
  const [selectedSize, setSelectedSize] = useState("3x3");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const serviceRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToService = useCallback(() => {
    serviceRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleAddToCart = useCallback(() => {
    if (!uploadedImage) {
      toast({
        title: "No image uploaded",
        description: "Please upload an image first to create your Polaroid.",
        variant: "destructive",
      });
      return;
    }

    const newItem: CartItem = {
      id: `${Date.now()}`,
      imageUrl: uploadedImage,
      frameId: selectedFrame,
      sizeId: selectedSize,
      quantity: 1,
    };

    setCartItems((prev) => [...prev, newItem]);
    setIsAdded(true);

    toast({
      title: "Added to cart!",
      description: "Your custom Polaroid has been added to your cart.",
    });

    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  }, [uploadedImage, selectedFrame, selectedSize, toast]);

  const handleRemoveItem = useCallback((itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const handleUpdateQuantity = useCallback(
    (itemId: string, quantity: number) => {
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, quantity } : item
        )
      );
    },
    []
  );

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
      />

      <HeroSection onGetStarted={scrollToService} />

      <section
        ref={serviceRef}
        className="py-16 md:py-24 px-6"
        id="create"
        data-testid="section-service"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-service-title">
              Create Your Custom Polaroid
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Upload your photo, choose your style, and watch your memories
              come to life in beautiful vintage prints.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <ImageUpload
                uploadedImage={uploadedImage}
                onImageUpload={setUploadedImage}
                onClearImage={() => setUploadedImage(null)}
              />

              {uploadedImage && (
                <div className="space-y-8">
                  <FrameSelector
                    selectedFrame={selectedFrame}
                    onSelectFrame={setSelectedFrame}
                  />

                  <SizeSelector
                    selectedSize={selectedSize}
                    onSelectSize={setSelectedSize}
                  />

                  <div className="flex justify-center">
                    <Button
                      size="lg"
                      className="px-10"
                      onClick={handleAddToCart}
                      disabled={isAdded}
                      data-testid="button-add-to-cart"
                    >
                      {isAdded ? (
                        <>
                          <Check className="mr-2 h-5 w-5" />
                          Added to Cart
                        </>
                      ) : (
                        <>
                          <Plus className="mr-2 h-5 w-5" />
                          Add to Cart
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {uploadedImage && (
              <div className="sticky top-24 flex items-center justify-center py-8">
                <PolaroidPreview
                  imageUrl={uploadedImage}
                  frameId={selectedFrame}
                  sizeId={selectedSize}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveItem}
        onUpdateQuantity={handleUpdateQuantity}
      />
    </div>
  );
}
