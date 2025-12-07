import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCartItemSchema, insertOrderSchema, frameStyles, polaroidSizes, addressSchema } from "@shared/schema";
import { z } from "zod";
import { getUncachableResendClient } from "./resend";

export function registerRoutes(
  app: Express
) {

  app.get("/api/frames", (_req, res) => {
    res.json(frameStyles);
  });

  app.get("/api/sizes", (_req, res) => {
    res.json(polaroidSizes);
  });

  app.get("/api/cart", async (req, res) => {
    const sessionId = req.headers["x-session-id"] as string || "default-session";
    const items = await storage.getCartItems(sessionId);
    res.json(items);
  });

  app.post("/api/cart", async (req, res) => {
    try {
      const sessionId = req.headers["x-session-id"] as string || "default-session";
      const validatedData = insertCartItemSchema.parse({
        ...req.body,
        sessionId,
      });

      const item = await storage.addCartItem(validatedData);
      res.status(201).json(item);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid cart item data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to add item to cart" });
      }
    }
  });

  app.patch("/api/cart/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { quantity } = req.body;

      if (typeof quantity !== "number" || quantity < 1) {
        return res.status(400).json({ error: "Quantity must be a positive number" });
      }

      const item = await storage.updateCartItemQuantity(id, quantity);
      if (!item) {
        return res.status(404).json({ error: "Cart item not found" });
      }

      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.removeCartItem(id);

      if (!success) {
        return res.status(404).json({ error: "Cart item not found" });
      }

      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to remove cart item" });
    }
  });

  app.delete("/api/cart", async (req, res) => {
    try {
      const sessionId = req.headers["x-session-id"] as string || "default-session";
      await storage.clearCart(sessionId);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to clear cart" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const sessionId = req.headers["x-session-id"] as string || "default-session";

      const validatedData = insertOrderSchema.parse({
        ...req.body,
        sessionId,
      });

      const order = await storage.createOrder(validatedData);

      const frame = frameStyles.find(f => f.id === validatedData.frameId);
      const size = polaroidSizes.find(s => s.id === validatedData.sizeId);

      const ownerEmail = "akashsannala2@gmail.com";

      if (ownerEmail) {
        try {
          const { client: resend, fromEmail } = await getUncachableResendClient();

          await resend.emails.send({
            from: `InstaVintage Orders <${fromEmail}>`,
            to: ownerEmail,
            subject: `New Polaroid Order from ${validatedData.fullName}`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h1 style="color: #333; border-bottom: 2px solid #e5e5e5; padding-bottom: 10px;">New Polaroid Order</h1>
                
                <h2 style="color: #666;">Customer Details</h2>
                <p><strong>Name:</strong> ${validatedData.fullName}</p>
                <p><strong>Email:</strong> ${validatedData.email}</p>
                <p><strong>Phone:</strong> ${validatedData.phone}</p>
                
                <h2 style="color: #666;">Shipping Address</h2>
                <p>${validatedData.addressLine1}</p>
                ${validatedData.addressLine2 ? `<p>${validatedData.addressLine2}</p>` : ''}
                <p>${validatedData.city}, ${validatedData.state} ${validatedData.postalCode}</p>
                <p>${validatedData.country}</p>
                
                <h2 style="color: #666;">Order Details</h2>
                <p><strong>Frame Style:</strong> ${frame?.name || validatedData.frameId}</p>
                <p><strong>Size:</strong> ${size?.dimensions || validatedData.sizeId}</p>
                <p><strong>Price:</strong> $${size?.price?.toFixed(2) || 'N/A'}</p>
                
                <h2 style="color: #666;">Image</h2>
                <p>The customer has uploaded an image for their Polaroid. The image is attached to this email and displayed below:</p>
                <img src="${validatedData.imageUrl}" alt="Customer uploaded image" style="max-width: 300px; border: 1px solid #ddd; padding: 4px;" />
                
                <hr style="margin-top: 30px; border: none; border-top: 1px solid #e5e5e5;" />
                <p style="color: #999; font-size: 12px;">This order was received via InstaVintage Polaroid Creator.</p>
              </div>
            `,
            attachments: [
              {
                filename: 'polaroid-image.png',
                content: validatedData.imageUrl.split(',')[1],
              },
            ],
          });
        } catch (emailError) {
          console.error("Failed to send email notification:", emailError);
        }
      }

      res.status(201).json(order);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid order data", details: error.errors });
      } else {
        console.error("Order creation error:", error);
        res.status(500).json({ error: "Failed to create order" });
      }
    }
  });

  app.post("/api/test-email", async (_req, res) => {
    try {
      const { client: resend, fromEmail } = await getUncachableResendClient();
      const data = await resend.emails.send({
        from: fromEmail,
        to: "akashsannala2@gmail.com",
        subject: "Hello World",
        html: "<strong>it works!</strong>",
      });
      res.json(data);
    } catch (error) {
      console.error("Failed to send email:", error);
      res.status(500).json({ error: "Failed to send email" });
    }
  });

}
