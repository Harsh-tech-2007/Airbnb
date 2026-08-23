import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function HostHome() {
  const [homes, setHomes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHomes = () => {
    api
      .get("/host/homes")
      .then((res) => setHomes(res.data.homes))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchHomes();
  }, []);

  const handleDelete = async (homeId) => {
    if (!window.confirm("Delete this home?")) return;
    await api.delete(`/host/delete-home/${homeId}`);
    fetchHomes();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500 text-lg">Loading…</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-rose-50 via-white to-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Your Listed Homes</h2>
          <Link
            to="/host/add-home"
            className="bg-rose-500 hover:bg-rose-600 text-white px-5 py-2.5 rounded-full font-semibold shadow-lg shadow-rose-200 transition-all duration-300"
          >
            + Add Home
          </Link>
        </div>

        {homes.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-12 text-center">
            <p className="text-slate-500 text-lg">You haven't listed any homes yet.</p>
            <Link
              to="/host/add-home"
              className="inline-block mt-6 bg-rose-500 text-white px-6 py-3 rounded-full hover:bg-rose-600 transition-all duration-300"
            >
              + Add Your First Home
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {homes.map((home) => (
              <div
                key={home.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 group"
              >
                <div className="overflow-hidden">
                  <img
                    src={home.photoUrl || "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"}
                    alt="House"
                    className="h-48 w-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold text-slate-900">{home.house_name}</h3>
                    <span className="rounded-full bg-rose-50 text-rose-500 px-2 py-0.5 text-xs font-semibold">
                      ⭐ {home.rating}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm">{home.location}</p>
                  <p className="text-slate-800 font-bold">${home.price} <span className="text-slate-400 font-normal text-sm">/ night</span></p>

                  <div className="flex gap-2 pt-2">
                    <Link
                      to={`/host/edit-home/${home.id}?editing=true`}
                      className="flex-1 text-center bg-slate-800 hover:bg-slate-700 text-white px-3 py-2 rounded-full text-sm font-semibold transition"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(home.id)}
                      className="flex-1 bg-red-100 hover:bg-red-200 text-red-600 px-3 py-2 rounded-full text-sm font-semibold transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
