import { useEffect, useState } from "react";
import HomeCard from "../components/HomeCard";
import api from "../api/axios";

export default function HomeList() {
  const [homes, setHomes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHomes = () => {
    api
      .get("/homes-list")
      .then((res) => setHomes(res.data.homes))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchHomes();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500 text-lg">Loading homes…</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-rose-50 via-white to-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">All Homes</h2>
          <span className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm border border-slate-200">
            {homes.length} available
          </span>
        </div>

        {homes.length === 0 ? (
          <p className="text-slate-500 text-center py-20">No homes listed yet.</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {homes.map((home) => (
              <HomeCard
                key={home.id}
                home={home}
                showFavButton
                onFavChange={fetchHomes}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
