import { useFavorites } from "../context/FavoritesContext";
import useFetch from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import RecipeCard from "../components/RecipeCard";

function FavoriteRecipe({ id }) {
  const { data, loading, error } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  const recipe = data.meals?.[0];
  if (!recipe) return null;

  return <RecipeCard recipe={recipe} />;
}

function FavoritesPage() {
  const { favoriteIds } = useFavorites();

  if (favoriteIds.length === 0) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Favorites</h1>
        <p>You have no favorite recipes yet. Browse and add some.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Favorites</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
        {favoriteIds.map((id) => (
          <FavoriteRecipe key={id} id={id} />
        ))}
      </div>
    </div>
  );
}

export default FavoritesPage;