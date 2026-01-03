import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "https://api.zsstroe.zerosoft.in";

/* ================= TYPES ================= */

export type CartItem = {
  productId: {
    _id: string;
    title: string;
    price: number;
    image: string;
    category: string;
  };
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  cartCount: number;
  addToCart: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  loading: boolean;
};

/* ================= CONTEXT ================= */

const CartContext = createContext<CartContextType | undefined>(undefined);

/* ================= PROVIDER ================= */

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const getToken = async () => {
    return await AsyncStorage.getItem("token");
  };

  /* ===== LOAD CART ===== */
  const loadCart = async () => {
    try {
      const token = await getToken();
      // const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NGY4ODdkYTk1ODcwMzhiZDE5MTA5NiIsImVtYWlsIjoiYWRtaW5AZ21haWwuY29tIiwiaWF0IjoxNzY3MzM2NDAxLCJleHAiOjE3Njc0MjI4MDF9.nJZzL6mQUOl4mrCvYfucqc60jj-pSLmlKT4jYe9vnWM";
      if (!token) return;

      const res = await fetch(`${API_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      console.log("cart get",data)
      setCart(data.items || []);
    } catch (err) {
      console.log("Load cart error", err);
    } finally {
      setLoading(false);
    }
  };

  /* ===== ADD TO CART ===== */
  const addToCart = async (productId: string, quantity: number) => {
    const token = await getToken();
    // const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NGY4ODdkYTk1ODcwMzhiZDE5MTA5NiIsImVtYWlsIjoiYWRtaW5AZ21haWwuY29tIiwiaWF0IjoxNzY3MzM2NDAxLCJleHAiOjE3Njc0MjI4MDF9.nJZzL6mQUOl4mrCvYfucqc60jj-pSLmlKT4jYe9vnWM";
    
        console.log("cart token",token)
    if (!token) return;

    await fetch(`${API_URL}/cart/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ productId, quantity }),
    });

    await loadCart();
  };

  /* ===== REMOVE FROM CART ===== */
  const removeFromCart = async (productId: string) => {
    const token = await getToken();
    if (!token) return;

    await fetch(`${API_URL}/cart/${productId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    await loadCart();
  };

  /* ===== CLEAR CART ===== */
  const clearCart = async () => {
    const token = await getToken();
    if (!token) return;

    await fetch(`${API_URL}/cart/clear`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        removeFromCart,
        clearCart,
        loading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

/* ================= HOOK ================= */

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
};
