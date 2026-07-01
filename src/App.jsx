import React, { useEffect, useState } from "react";
import Card from "./components/Card";
import Dashboard from "./components/Dashboard";

const App = () => {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showFav, setShowFav] = useState(false);

  const [fav, setFav] = useState(() => {
    const saved = localStorage.getItem("fav");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("fav", JSON.stringify(fav));
  }, [fav]);

  const searchRecipe = async () => {
    if (!search.trim()) return;

    setShowFav(false);
    setLoading(true);

    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
    );

    const data = await res.json();

    setRecipes(data.meals || []);
    setLoading(false);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
      }}
    >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
   <div className="relative z-10">
    <Dashboard
      showFav={showFav}
      setShowFav={setShowFav}
    />

      <div className="text-center pt-5">
        <h1 className="inline-block bg-gray-700 text-white text-4xl font-bold px-8 py-4 rounded-full shadow-lg">
          RECIPE FINDER
        </h1>
      </div>

      <div className="flex justify-center gap-2 mt-10">
        <input
          type="text"
          placeholder="Find new and tasty recipes..."
          className="w-96 px-4 py-3 rounded-lg outline-none bg-gray-700 text-white"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") searchRecipe();
          }}
        />

        <button
          onClick={searchRecipe}
          className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-lg"
        >
          Search
        </button>
      </div>

      {loading && (
        <p className="text-center text-white mt-8 text-xl animate-pulse">
          Loading Recipes...
        </p>
      )}

      {!loading &&
        !showFav &&
        recipes.length === 0 &&
        search && (
          <p className="text-center text-white mt-8 text-xl">
            No recipes found 😢
          </p>
        )}

      {showFav && fav.length === 0 && (
        <p className="text-center text-white mt-8 text-xl">
          ❤️ No favourite recipes yet.
        </p>
      )}

      <Card
        recipes={showFav ? fav : recipes}
        fav={fav}
        setFav={setFav}
      />
      </div>
    </div>
  );
};

export default App;