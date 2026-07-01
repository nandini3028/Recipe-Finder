import React from "react";
import { Heart } from "lucide-react";

const Card = ({ recipes, fav, setFav }) => {
  const toggleFavourite = (meal) => {
    const exists = fav.some(
      (item) => item.idMeal === meal.idMeal
    );

    if (exists) {
      setFav(
        fav.filter((item) => item.idMeal !== meal.idMeal)
      );
    } else {

      setFav([...fav, meal]);
    }
  };

  return (
    <div className="flex flex-wrap justify-center gap-8 mt-8 pb-10">
      {recipes.map((meal) => {
        const isLiked = fav.some(
          (item) => item.idMeal === meal.idMeal
        );

        return (
          <div
            key={meal.idMeal}
            className="bg-white w-72 rounded-xl shadow-xl overflow-hidden"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-52 object-cover"
            />

            <div className="p-4">
              <h2 className="font-bold text-xl">
                {meal.strMeal}
              </h2>

              <p className="mt-2">
                <span className="font-semibold">
                  Country:
                </span>{" "}
                {meal.strArea}
              </p>

              <div className="flex justify-between items-center mt-5">
                <a
                  href={meal.strSource || meal.strYoutube}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg"
                >
                  View Recipe
                </a>

                <button
                  onClick={() =>
                    toggleFavourite(meal)
                  }
                >
                  <Heart
                    size={28}
                    className={
                      isLiked
                        ? "fill-red-500 text-red-500 cursor-pointer"
                        : "text-gray-500 cursor-pointer"
                    }
                  />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Card;