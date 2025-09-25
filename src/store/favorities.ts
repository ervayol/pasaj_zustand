/*
// src/store/favorites.ts
// -----------------------------
import { create } from "zustand";
import { Product } from "./products";

/**
 * Favorites store: favorites dizisi + toggle/isFavorite fonksiyonları.
 * (Basit, synchronous; istersen persist ekleyebilirim.)
 *  /
interface FavoritesState {
  favorites: Product[];
  toggleFavorite: (product: Product) => void;
  isFavorite: (id: string) => boolean;
  setFavorites: (list: Product[]) => void;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],
  toggleFavorite: (product: Product) => {
    set((state) => {
      const exists = state.favorites.some((f) => f.id === product.id);
      return {
        favorites: exists
          ? state.favorites.filter((f) => f.id !== product.id)
          : [...state.favorites, product],
      };
    });
  },
  isFavorite: (id: string) => get().favorites.some((f) => f.id === id),
  setFavorites: (list: Product[]) => set({ favorites: list }),
}));

// -----------------------------
// örnek: src/pages/favorities.tsx (zustand ile kullanım örneği)
// -----------------------------
/*
"use client";

import RootLayout from "@/components/layout/RootLayout";
import ProductCard from "@/components/ProductCard";
import { useFavoritesStore } from "@/store/favorites";

export default function FavoritesPage() {
  // selector kullanarak sadece gerekli state/fonksiyonları alıyoruz
  const favorites = useFavoritesStore((s) => s.favorites);
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);
  const isFavorite = useFavoritesStore((s) => s.isFavorite);

  return (
    <RootLayout>
      <main className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6">Favorilerim</h2>

        {favorites.length === 0 ? (
          <p className="text-gray-600">Henüz favori ürününüz yok.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {favorites.map((p) => (
              // ProductCard mevcut signature: product prop bekliyor
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </main>
    </RootLayout>
  );
}
*/

// -----------------------------
// örnek: src/components/sections/BestSellers.tsx (store ile product çekme örneği)
// -----------------------------
/*
"use client";

import React, { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { useProductStore } from "@/store/products";
import { useFavoritesStore } from "@/store/favorites";

export default function BestSellers() {
  const [activeCategory, setActiveCategory] = useState<string>("Tümü");
  const products = useProductStore((s) => s.products);
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);
  const isFavorite = useFavoritesStore((s) => s.isFavorite);

  const filtered = activeCategory === "Tümü"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <section className="max-w-7xl mx-auto px-4 mt-12">
      <h2 className="text-2xl font-bold mb-6">En Çok Satanlar</h2>

      {/* kategori UI buraya *}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
*/

"use client";
import { create } from "zustand";
import { Product } from "./products";

interface FavoritesState {
  favorites: Product[];
  toggleFavorite: (p: Product) => void;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],
  toggleFavorite: (p) => {
    const favs = get().favorites;
    const exists = favs.find((f) => f.id === p.id);
    if (exists) {
      set({ favorites: favs.filter((f) => f.id !== p.id) });
    } else {
      set({ favorites: [...favs, p] });
    }
  },
}));
