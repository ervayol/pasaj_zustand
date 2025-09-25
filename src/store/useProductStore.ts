import { create } from "zustand";

interface ProductState {
  products: string[];
  addProduct: (p: string) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  addProduct: (p) => set((state) => ({ products: [...state.products, p] })),
}));
