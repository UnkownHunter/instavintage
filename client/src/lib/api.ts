import type { CartItem, InsertCartItem, Order, InsertOrder, AddressData } from "@shared/schema";

const getSessionId = (): string => {
  let sessionId = localStorage.getItem("instavintage-session");
  if (!sessionId) {
    sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem("instavintage-session", sessionId);
  }
  return sessionId;
};

async function apiRequest(
  method: string,
  url: string,
  data?: unknown,
  extraHeaders?: Record<string, string>
): Promise<Response> {
  const headers: Record<string, string> = {
    ...extraHeaders,
  };
  if (data) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(url, {
    method,
    headers,
    body: data ? JSON.stringify(data) : undefined,
    credentials: "include",
  });

  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }

  return res;
}

export const cartApi = {
  getItems: async (): Promise<CartItem[]> => {
    const response = await fetch("/api/cart", {
      headers: {
        "x-session-id": getSessionId(),
      },
    });
    if (!response.ok) throw new Error("Failed to fetch cart items");
    return response.json();
  },

  addItem: async (item: Omit<InsertCartItem, "sessionId">): Promise<CartItem> => {
    const response = await apiRequest("POST", "/api/cart", item, {
      "x-session-id": getSessionId(),
    });
    return response.json();
  },

  updateQuantity: async (id: string, quantity: number): Promise<CartItem> => {
    const response = await apiRequest("PATCH", `/api/cart/${id}`, { quantity }, {
      "x-session-id": getSessionId(),
    });
    return response.json();
  },

  removeItem: async (id: string): Promise<void> => {
    await apiRequest("DELETE", `/api/cart/${id}`, undefined, {
      "x-session-id": getSessionId(),
    });
  },

  clearCart: async (): Promise<void> => {
    await apiRequest("DELETE", "/api/cart", undefined, {
      "x-session-id": getSessionId(),
    });
  },
};

export interface OrderSubmission {
  imageUrl: string;
  frameId: string;
  sizeId: string;
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export const orderApi = {
  createOrder: async (order: OrderSubmission): Promise<Order> => {
    const response = await apiRequest("POST", "/api/orders", order, {
      "x-session-id": getSessionId(),
    });
    return response.json();
  },
};
