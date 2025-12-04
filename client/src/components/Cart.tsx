import { useEffect, useCallback } from "react";
import { X, Trash2, ShoppingBag, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { frameStyles, polaroidSizes, type CartItem } from "@shared/schema";

export type { CartItem };

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (itemId: string) => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
}

export default function Cart({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onUpdateQuantity,
}: CartProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    },
    [isOpen, onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
  const calculateItemPrice = (item: CartItem) => {
    const size = polaroidSizes.find((s) => s.id === item.sizeId);
    return (size?.price || 0) * item.quantity;
  };

  const subtotal = items.reduce((sum, item) => sum + calculateItemPrice(item), 0);
  const shipping = items.length > 0 ? 4.99 : 0;
  const total = subtotal + shipping;

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
        data-testid="overlay-cart"
      />

      <div
        className="fixed top-0 right-0 h-full w-full max-w-md bg-background z-50 shadow-2xl"
        data-testid="container-cart"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between gap-4 p-6 border-b">
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-6 w-6 text-primary" />
              <h2 className="text-xl font-semibold font-display" data-testid="text-cart-title">
                Your Cart
              </h2>
            </div>
            <Button
              size="icon"
              variant="ghost"
              onClick={onClose}
              data-testid="button-close-cart"
              aria-label="Close cart"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
                <ShoppingBag className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2" data-testid="text-empty-cart">
                Your cart is empty
              </h3>
              <p className="text-muted-foreground text-sm">
                Add some beautiful Polaroids to get started
              </p>
            </div>
          ) : (
            <>
              <ScrollArea className="flex-1">
                <div className="p-6 space-y-4">
                  {items.map((item) => {
                    const frame = frameStyles.find((f) => f.id === item.frameId);
                    const size = polaroidSizes.find((s) => s.id === item.sizeId);
                    const itemPrice = calculateItemPrice(item);

                    return (
                      <div
                        key={item.id}
                        className="flex gap-4 p-4 rounded-xl bg-card border border-card-border"
                        data-testid={`cart-item-${item.id}`}
                      >
                        <div
                          className="w-20 h-24 rounded-md overflow-hidden flex-shrink-0"
                          style={{
                            backgroundColor: frame?.bgColor,
                            padding: "4px",
                          }}
                        >
                          <img
                            src={item.imageUrl}
                            alt="Cart item"
                            className="w-full h-full object-cover rounded-sm"
                            data-testid={`img-cart-item-${item.id}`}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground truncate" data-testid={`text-cart-item-frame-${item.id}`}>
                            {frame?.name}
                          </p>
                          <p className="text-sm text-muted-foreground" data-testid={`text-cart-item-size-${item.id}`}>
                            {size?.dimensions}
                          </p>

                          <div className="flex items-center gap-2 mt-2">
                            <Button
                              size="icon"
                              variant="outline"
                              className="h-7 w-7"
                              onClick={() =>
                                onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                              }
                              data-testid={`button-decrease-${item.id}`}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-sm font-medium" data-testid={`text-quantity-${item.id}`}>
                              {item.quantity}
                            </span>
                            <Button
                              size="icon"
                              variant="outline"
                              className="h-7 w-7"
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              data-testid={`button-increase-${item.id}`}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>

                        <div className="flex flex-col items-end justify-between">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7 text-muted-foreground"
                            onClick={() => onRemoveItem(item.id)}
                            data-testid={`button-remove-${item.id}`}
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                          <p className="font-semibold text-foreground" data-testid={`text-item-price-${item.id}`}>
                            ${itemPrice.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>

              <div className="p-6 border-t space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground" data-testid="text-subtotal">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-foreground" data-testid="text-shipping">${shipping.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span className="text-primary" data-testid="text-total">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Button className="w-full" size="lg" data-testid="button-checkout">
                  Proceed to Checkout
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
