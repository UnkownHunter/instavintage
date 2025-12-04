import { useState } from "react";
import Cart from "../Cart";
import { Button } from "@/components/ui/button";
import type { CartItem } from "@shared/schema";

export default function CartExample() {
  const [isOpen, setIsOpen] = useState(true);
  const [items, setItems] = useState<CartItem[]>([
    {
      id: "1",
      sessionId: "demo",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      frameId: "classic-white",
      sizeId: "3x3",
      quantity: 2,
    },
    {
      id: "2",
      sessionId: "demo",
      imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      frameId: "vintage-cream",
      sizeId: "2.5x2.5",
      quantity: 1,
    },
  ]);

  const handleRemove = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
    console.log(`Removed item: ${id}`);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
    console.log(`Updated quantity for ${id}: ${quantity}`);
  };

  return (
    <div className="min-h-[600px] bg-background p-8">
      <Button onClick={() => setIsOpen(true)}>Open Cart</Button>
      <Cart
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={items}
        onRemoveItem={handleRemove}
        onUpdateQuantity={handleUpdateQuantity}
      />
    </div>
  );
}
