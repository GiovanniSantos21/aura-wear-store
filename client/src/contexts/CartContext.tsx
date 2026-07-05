import React, { createContext, useContext, useState, useEffect } from "react";
import type { CartItem, Cart } from "@/types";

interface CartContextType {
  cart: Cart;
  addToCart: (
    productId: string,
    quantity: number,
    color: string,
    size: string
  ) => void;
  removeFromCart: (productId: string, color: string, size: string) => void;
  updateQuantity: (
    productId: string,
    quantity: number,
    color: string,
    size: string
  ) => void;
  clearCart: () => void;
  cartItemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 });

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("aura-cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to load cart from localStorage", e);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("aura-cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (
    productId: string,
    quantity: number,
    color: string,
    size: string
  ) => {
    setCart((prevCart) => {
      const existingItem = prevCart.items.find(
        (item) =>
          item.productId === productId &&
          item.selectedColor === color &&
          item.selectedSize === size
      );

      let newItems: CartItem[];
      if (existingItem) {
        newItems = prevCart.items.map((item) =>
          item.productId === productId &&
          item.selectedColor === color &&
          item.selectedSize === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newItems = [
          ...prevCart.items,
          { productId, quantity, selectedColor: color, selectedSize: size },
        ];
      }

      return { items: newItems, total: calculateTotal(newItems) };
    });
  };

  const removeFromCart = (
    productId: string,
    color: string,
    size: string
  ) => {
    setCart((prevCart) => {
      const newItems = prevCart.items.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.selectedColor === color &&
            item.selectedSize === size
          )
      );
      return { items: newItems, total: calculateTotal(newItems) };
    });
  };

  const updateQuantity = (
    productId: string,
    quantity: number,
    color: string,
    size: string
  ) => {
    setCart((prevCart) => {
      const newItems = prevCart.items.map((item) =>
        item.productId === productId &&
        item.selectedColor === color &&
        item.selectedSize === size
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      );
      return { items: newItems, total: calculateTotal(newItems) };
    });
  };

  const clearCart = () => {
    setCart({ items: [], total: 0 });
  };

  const cartItemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}

function calculateTotal(items: CartItem[]): number {
  // This will be calculated based on actual product prices
  // For now, we'll return a placeholder
  return items.reduce((sum) => sum, 0);
}
