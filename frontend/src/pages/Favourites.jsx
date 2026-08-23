import { useEffect, useState } from "react";
import HomeCard from "../components/HomeCard";
import api from "../api/axios";

export default function Favourites() {
  const [favHomes, setFavHomes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavs = () => {
    api
      .get("/favourites")
      .then((res) => setFavHomes(res.data.favHomes))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchFavs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500 text-lg">Loading favourites…</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-rose-50 via-white to-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Your Favourites
          </h2>
          <span className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm border border-slate-200">
            {favHomes.length} saved
          </span>
        </div>

        {favHomes.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-12 text-center">
            <p className="text-slate-500 text-lg">No favourites yet.</p>
            <p className="text-slate-400 mt-2">Browse homes and add some to your list!</p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favHomes.map((home) => (
              <HomeCard
                key={home.id}
                home={home}
                showDeleteFav
                onFavChange={fetchFavs}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
