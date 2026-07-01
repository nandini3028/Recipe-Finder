import React from "react";

const Dashboard = ({ showFav, setShowFav }) => {
  return (
    <div className="p-5">
      <button
        onClick={() => setShowFav(!showFav)}
        className="bg-blue-900 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold cursor-pointer transition"
      >
        {showFav ? "🏠 Home" : "❤️ View Favourites"}
      </button>
    </div>
  );
};

export default Dashboard;