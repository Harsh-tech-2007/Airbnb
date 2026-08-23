import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-slate-100 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl mb-6">🏚️</div>
        <h1 className="text-6xl font-black text-slate-900 mb-4">404</h1>
        <p className="text-xl text-slate-600 mb-8">
          Oops! This page doesn't exist.
        </p>
        <Link
          to="/"
          className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg shadow-rose-200 transition-all duration-300"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
