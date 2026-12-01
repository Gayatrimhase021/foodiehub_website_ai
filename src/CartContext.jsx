import { createContext, useContext, useEffect, useMemo, useState } from "react";
import React from "react";

const CartContext = createContext(null);

function readSavedCart() {
  try {
    const saved = localStorage.getItem("foodiehub-cart");
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Could not read the saved FoodieHub cart.", error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readSavedCart);

  useEffect(() => {
    try {
      localStorage.setItem("foodiehub-cart", JSON.stringify(items));
    } catch (error) {
      console.error("Could not save the FoodieHub cart.", error);
    }
  }, [items]);

  const value = useMemo(() => {
    const addItem = (food) => setItems((current) => {
      const existing = current.find((item) => item.id === food.id);
      return existing
        ? current.map((item) => item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...food, quantity: 1 }];
    });
    const changeQuantity = (id, change) => setItems((current) =>
      current
        .map((item) => item.id === id ? { ...item, quantity: item.quantity + change } : item)
        .filter((item) => item.quantity > 0),
    );
    const removeItem = (id) => setItems((current) => current.filter((item) => item.id !== id));
    const clearCart = () => setItems([]);
    return {
      items,
      addItem,
      changeQuantity,
      removeItem,
      clearCart,
      itemCount: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce((total, item) => total + item.price * item.quantity, 0),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider.");
  return context;
}
