import { Link } from "react-router-dom";
import api from "../api/axios";

export default function HomeCard({ home, showFavButton = false, showDeleteFav = false, onFavChange }) {
  const handleAddFav = async (e) => {
    e.preventDefault();
    try {
      await api.post("/favourites", { Id: home.id });
      if (onFavChange) onFavChange();
    } catch (err) {
      console.error("Failed to add favourite", err);
    }
  };

  const handleRemoveFav = async () => {
    try {
      await api.delete(`/favourites/${home.id}`);
      if (onFavChange) onFavChange();
    } catch (err) {
      console.error("Failed to remove favourite", err);
    }
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 group">
      <div className="overflow-hidden">
        <img
          src={home.photoUrl || "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"}
          alt="House"
          className="h-56 w-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start gap-3">
          <h3 className="text-xl font-semibold text-slate-900">{home.house_name}</h3>
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 text-rose-500 px-3 py-1 text-sm font-semibold">
            ⭐ {home.rating}
          </span>
        </div>

        <p className="text-slate-500 mt-2">{home.location}</p>

        <div className="flex items-center justify-between mt-6">
          <div>
            <span className="text-2xl font-bold text-slate-900">${home.price}</span>
            <span className="text-slate-500"> /night</span>
          </div>

          <div className="flex gap-2">
            <Link
              to={`/homes/${home.id}`}
              className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300"
            >
              Details
            </Link>

            {showFavButton && (
              <button
                onClick={handleAddFav}
                className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300"
              >
                ♡ Fav
              </button>
            )}

            {showDeleteFav && (
              <button
                onClick={handleRemoveFav}
                className="bg-red-100 hover:bg-red-200 text-red-600 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300"
              >
                Remove
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
