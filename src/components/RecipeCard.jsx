import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "12px", borderRadius: "8px" }}>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} style={{ width: "100%", borderRadius: "8px" }}/>
      <h3>{recipe.strMeal}</h3>
      <Link to={`/recipe/${recipe.idMeal}`}>View Recipe</Link>
    </div>
  );
}

export default RecipeCard;