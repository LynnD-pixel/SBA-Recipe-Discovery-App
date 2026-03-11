import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";

function Home() {
  const { data, loading, error } = useFetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Recipe Categories</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
        {data.categories.map((category) => (
          <Link
            key={category.idCategory}
            to={`/category/${category.strCategory}`}
            style={{ border: "1px solid #ddd", padding: "12px", borderRadius: "8px", textDecoration: "none", color: "inherit" }}
          >
            <img
              src={category.strCategoryThumb}
              alt={category.strCategory}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h3>{category.strCategory}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;