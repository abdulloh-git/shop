import { create } from 'zustand';
import axios from 'axios';
import type { IProduct, IProductResponse } from "../types/types";

interface IProductState {
  products: IProduct[];
  loading: boolean;
  cart: IProduct[];
  fetchProducts: () => Promise<void>;
  addToCart: (product: IProduct) => void;
  removeFromCart: (id: number) => void;
}

export const useProductStore = create<IProductState>((set, get) => ({
  products: [],
  loading: false,
  cart: [],

  fetchProducts: async () => {
    set({ loading: true });
    try {
      const res = await axios.get<IProductResponse>('https://dummyjson.com/products?limit=100');
      set({ products: res.data.products, loading: false });
    } catch (error) {
        console.log(error);
    }
  },

  addToCart: (product: IProduct) => {
    const cart = get().cart;
    set({ cart: [...cart, product] });
  },

  removeFromCart: (id: number) => {
    const cart = get().cart.filter(item => item.id !== id);
    set({ cart });
  },
}));