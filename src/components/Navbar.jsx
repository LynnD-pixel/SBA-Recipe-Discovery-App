import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?query=${encodeURIComponent(query)}`);
    setQuery("");
  }

  return (
    <nav style={{ display: "flex", gap: "16px", padding: "16px", borderBottom: "1px solid #ddd" }}>
      <Link to="/">Home</Link>
      <Link to="/favorites">Favorites</Link>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Search recipes..." value={query}  onChange={(e) => setQuery(e.target.value)}/>
        <button type="submit">Search</button>
      </form>
    </nav>
  );
}

export default Navbar;