import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function HomeDetails() {
  const { homeId } = useParams();
  const navigate = useNavigate();
  const [home, setHome] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/homes/${homeId}`)
      .then((res) => setHome(res.data.home))
      .catch(() => navigate("/homes"))
      .finally(() => setLoading(false));
  }, [homeId]);

  const addToFav = async () => {
    await api.post("/favourites", { Id: home.id });
    navigate("/favourites");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Loading…</p>
      </div>
    );
  }

  if (!home) return null;

  return (
    <div className="bg-gradient-to-b from-rose-50 via-white to-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-rose-500 hover:text-rose-600 font-semibold flex items-center gap-1"
        >
          ← Back
        </button>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <img
            src={home.photoUrl || "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200"}
            alt={home.house_name}
            className="w-full h-72 object-cover"
          />

          <div className="p-8 space-y-4">
            <div className="flex justify-between items-start">
              <h1 className="text-3xl font-bold text-slate-900">{home.house_name}</h1>
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 text-rose-500 px-4 py-2 text-base font-semibold">
                ⭐ {home.rating}
              </span>
            </div>

            <p className="text-slate-500 text-lg">{home.location}</p>

            <div className="flex items-center gap-4 pt-4">
              <div>
                <span className="text-3xl font-bold text-slate-900">${home.price}</span>
                <span className="text-slate-500"> / night</span>
              </div>

              <button
                onClick={addToFav}
                className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-rose-200 transition-all duration-300"
              >
                ♡ Add to Favourites
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
