import { createContext, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useLocalStorage("favoriteRecipes", []);

  function addFavorite(id) {
    if (!favoriteIds.includes(id)) {
      setFavoriteIds([...favoriteIds, id]);
    }
  }

  function removeFavorite(id) {
    setFavoriteIds(favoriteIds.filter((favId) => favId !== id));
  }

  function isFavorite(id) {
    return favoriteIds.includes(id);
  }

  const value = useMemo(
    () => ({
      favoriteIds,
      addFavorite,
      removeFavorite,
      isFavorite,
    }),
    [favoriteIds]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}