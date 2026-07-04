import React, { createContext, useContext, useState, ReactNode } from "react";

const FavoritesContext = createContext<any>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<any[]>([]);

  function addFavorite(product: any) {
    setFavorites([...favorites, product]);
  }

  function removeFavorite(productId: number) {
    const newList = favorites.filter((item) => item.id !== productId);
    setFavorites(newList);
  }

  function isFavorite(productId: number) {
    return favorites.some((item) => item.id === productId);
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}