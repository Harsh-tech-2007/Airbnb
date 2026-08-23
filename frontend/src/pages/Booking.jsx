import { useEffect, useState } from "react";
import HomeCard from "../components/HomeCard";
import api from "../api/axios";

export default function Booking() {
  const [homes, setHomes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/booking")
      .then((res) => setHomes(res.data.homes))
      .finally(() => setLoading(false));
  }, []);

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
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
          Book a Stay
        </h2>

        {homes.length === 0 ? (
          <p className="text-slate-500 text-center py-20">No homes available for booking.</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {homes.map((home) => (
              <HomeCard key={home.id} home={home} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
