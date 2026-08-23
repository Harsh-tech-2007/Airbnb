import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function Home() {
  const [homes, setHomes] = useState([]);

  useEffect(() => {
    api.get("/homes").then((res) => setHomes(res.data.homes));
  }, []);

  return (
    <div className="bg-gradient-to-b from-rose-50 via-white to-slate-100 text-slate-800 min-h-screen">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-rose-100 text-rose-600 px-4 py-2 text-sm font-semibold shadow-sm">
              ✨ Stay somewhere beautiful
            </span>

            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
                Find a stay{" "}
                <span className="text-rose-500">that feels like home</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                Explore cozy homes, stylish apartments, and memorable stays.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#homes"
                className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-rose-200 transition-all duration-300 hover:-translate-y-0.5"
              >
                Explore Homes
              </a>
              <Link
                to="/host/add-home"
                className="border border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5"
              >
                Become a Host
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-4 -left-4 bg-white rounded-2xl p-4 shadow-xl z-10">
              <p className="text-sm text-slate-500">Top Rated</p>
              <p className="text-lg font-bold text-rose-500">Sunset Villa</p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200"
              alt="Modern House"
              className="rounded-[28px] shadow-2xl w-full h-[500px] object-cover border border-white/60"
            />
            <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur rounded-2xl px-4 py-3 shadow-xl">
              <div className="text-sm text-slate-500">From</div>
              <div className="text-xl font-bold text-slate-900">$129 / night</div>
            </div>
          </div>
        </div>
      </section>

      {/* Homes grid */}
      <section id="homes" className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Explore Homes
          </h2>
          <span className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm border border-slate-200">
            {homes.length} available
          </span>
        </div>

        {homes.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-12 text-center">
            <h3 className="text-2xl font-semibold text-slate-800">No Homes Yet</h3>
            <p className="text-slate-500 mt-3">Be the first host to list a property.</p>
            <Link
              to="/host/add-home"
              className="inline-block mt-6 bg-rose-500 text-white px-6 py-3 rounded-full hover:bg-rose-600 transition-all duration-300 shadow-lg shadow-rose-200"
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
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "🏡", title: "Comfort", desc: "Stylish stays for every trip." },
            { icon: "💰", title: "Host", desc: "Start listing your place easily." },
            { icon: "🌍", title: "Explore", desc: "Discover stays all over the world." },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-5xl mb-4">{icon}</div>
              <h4 className="text-xl font-semibold mb-2 text-slate-900">{title}</h4>
              <p className="text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-300">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm">
          © 2026 Airbnb Clone. Built with React + Tailwind CSS.
        </div>
      </footer>
    </div>
  );
}
