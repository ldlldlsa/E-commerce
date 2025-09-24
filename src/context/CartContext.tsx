"use client"

import getLoggedUserCart from "@/cartAction/getLoggedusercart";
import { createContext, useEffect, useState, ReactNode } from "react";

// Type for the context value
interface CartContextType {
  numberOfCartItem: number;
  setNumberOfCartItem: (count: number) => void;
}

// Type for the provider props
interface CartContextProviderProps {
  children: ReactNode;
}

// Type for the API response (adjust based on your actual API response structure)
interface CartProduct {
  count: number;
  // Add other product properties as needed
}

interface CartResponse {
  status: string;
  data: {
    products: CartProduct[];
  };
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartContextProvider({ children }: CartContextProviderProps) {
  const [numberOfCartItem, setNumberOfCartItem] = useState<number>(0);

  async function getCart(): Promise<void> {
    try {
      const res: CartResponse = await getLoggedUserCart();
      // console.log(res)
      
      if (res?.status === "success") {
        // console.log(res.data.products)
        let sum = 0;
        res.data.products.forEach((product) => {
          sum += product.count;
        });
        setNumberOfCartItem(sum);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItem, setNumberOfCartItem }}>
      {children}
    </CartContext.Provider>
  );
}