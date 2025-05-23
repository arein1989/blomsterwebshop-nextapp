"use client";
import { createContext, useContext, useState, ReactNode } from 'react';

type CartItem = {
  idBlomst: string;
  quantity: number;
  [key: string]: unknown; // For at tillade ekstra felter fra produktet
};

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, newQuantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

type CartProviderProps = {
  children: ReactNode;
};

export function CartProvider({ children }: CartProviderProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: Omit<CartItem, 'quantity'>) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.idBlomst === product.idBlomst);
      if (existingItem) {
        return prevItems.map(item =>
          item.idBlomst === product.idBlomst
            ? { ...item, ...product, idBlomst: item.idBlomst, quantity: (item.quantity ?? 1) + 1 }
            : item
        ) as CartItem[];
      }
      return [...prevItems, { ...product, quantity: 1 } as CartItem];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.idBlomst !== productId));
  };

  const updateQuantity = (productId: string, newQuantity: number) => {
    setCartItems(prevItems => {
      if (newQuantity <= 0) {
        return prevItems.filter(item => item.idBlomst !== productId);
      }
      return prevItems.map(item =>
        item.idBlomst === productId
          ? { ...item, quantity: newQuantity }
          : item
      );
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export { CartContext };