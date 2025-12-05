import { useState, useRef, useCallback } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ImageUpload from "@/components/ImageUpload";
import FrameSelector from "@/components/FrameSelector";
import SizeSelector from "@/components/SizeSelector";
import PolaroidPreview from "@/components/PolaroidPreview";
import AddressForm from "@/components/AddressForm";
import Cart from "@/components/Cart";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Plus, Check, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cartApi, orderApi } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import type { CartItem, AddressData } from "@shared/schema";

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedFrame, setSelectedFrame] = useState("classic-white");
  const [selectedSize, setSelectedSize] = useState("3x3");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const serviceRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const { data: cartItems = [], isLoading: isLoadingCart } = useQuery<CartItem[]>({
    queryKey: ["/api/cart"],
    queryFn: cartApi.getItems,
  });

  const addToCartMutation = useMutation({
    mutationFn: cartApi.addItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      setIsAdded(true);
      toast({
        title: "Added to cart!",
        description: "Your custom Polaroid has been added to your cart.",
      });
      setTimeout(() => setIsAdded(false), 2000);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateQuantityMutation = useMutation({
    mutationFn: ({ id, quantity }: { id: string; quantity: number }) =>
      cartApi.updateQuantity(id, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: cartApi.removeItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  const orderMutation = useMutation({
    mutationFn: orderApi.createOrder,
    onSuccess: () => {
      toast({
        title: "Order Submitted!",
        description: "Your order has been sent to the owner. They will contact you soon.",
      });
      setUploadedImage(null);
      setSelectedFrame("classic-white");
      setSelectedSize("3x3");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit order. Please try again.",
        variant: "destructive",
      });
    },
  });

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

    addToCartMutation.mutate({
      imageUrl: uploadedImage,
      frameId: selectedFrame,
      sizeId: selectedSize,
      quantity: 1,
    });
  }, [uploadedImage, selectedFrame, selectedSize, addToCartMutation, toast]);

  const handleRemoveItem = useCallback(
    (itemId: string) => {
      removeItemMutation.mutate(itemId);
    },
    [removeItemMutation]
  );

  const handleUpdateQuantity = useCallback(
    (itemId: string, quantity: number) => {
      updateQuantityMutation.mutate({ id: itemId, quantity });
    },
    [updateQuantityMutation]
  );

  const handleOrderSubmit = useCallback(
    (addressData: AddressData) => {
      if (!uploadedImage) {
        toast({
          title: "No image uploaded",
          description: "Please upload an image first to create your Polaroid.",
          variant: "destructive",
        });
        return;
      }

      orderMutation.mutate({
        imageUrl: uploadedImage,
        frameId: selectedFrame,
        sizeId: selectedSize,
        ...addressData,
      });
    },
    [uploadedImage, selectedFrame, selectedSize, orderMutation, toast]
  );

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemCount={totalCartItems}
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
                      disabled={isAdded || addToCartMutation.isPending}
                      data-testid="button-add-to-cart"
                    >
                      {addToCartMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Adding...
                        </>
                      ) : isAdded ? (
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

          {uploadedImage && (
            <div className="mt-16 max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2" data-testid="text-address-title">
                  Where Should We Send Your Polaroid?
                </h3>
                <p className="text-muted-foreground">
                  Enter your delivery address below to complete your order.
                </p>
              </div>
              <AddressForm
                onSubmit={handleOrderSubmit}
                isLoading={orderMutation.isPending}
                disabled={!uploadedImage}
              />
            </div>
          )}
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
