import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useLocalStorage("bipki.favorites", []);

  const toggleFavorite = (productId) => {
    setIds((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );
  };

  const isFavorite = (productId) => ids.includes(productId);

  const clearFavorites = () => setIds([]);

  return (
    <FavoritesContext.Provider value={{ ids, toggleFavorite, isFavorite, clearFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites должен вызываться внутри FavoritesProvider");
  }
  return context;
}
