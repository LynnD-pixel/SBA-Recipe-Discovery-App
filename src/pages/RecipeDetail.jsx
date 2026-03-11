import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import { useFavorites } from "../context/FavoritesContext";

function RecipeDetail() {
  const { recipeId } = useParams();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const { data, loading, error } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
  );

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  const recipe = data.meals?.[0];

  if (!recipe) return <p>Recipe not found.</p>;

  const favorite = isFavorite(recipe.idMeal);

  return (
    <div style={{ padding: "20px" }}>
      <h1>{recipe.strMeal}</h1>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} style={{ width: "300px", borderRadius: "8px" }}/>

      <div style={{ margin: "16px 0" }}>
        <button onClick={() => favorite ? removeFavorite(recipe.idMeal) : addFavorite(recipe.idMeal)}>
          {favorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>
      </div>

      <h2>Instructions</h2>
      <p>{recipe.strInstructions}</p>
    </div>
  );
}

export default RecipeDetail;