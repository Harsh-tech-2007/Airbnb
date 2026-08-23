import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isLoggedIn, logout } = useAuth();
  const { pathname } = useLocation();

  const navLink = (to, label, activePath) => {
    const active = pathname === activePath || pathname === to;
    return (
      <Link
        to={to}
        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
          active
            ? "bg-rose-500 text-white shadow-sm"
            : "text-slate-600 hover:bg-white hover:text-rose-500"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-3xl">🏠</span>
            <h1 className="text-2xl font-bold text-rose-500 tracking-tight">
              Airbnb
            </h1>
          </Link>

          {/* Centre nav */}
          <div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-full p-1">
            {navLink("/", "Home", "/")}

            {isLoggedIn && user?.userType === "user" && (
              <>
                {navLink("/homes", "Homes")}
                {navLink("/booking", "Booking")}
                {navLink("/favourites", "Favourites")}
              </>
            )}

            {isLoggedIn && user?.userType === "host" && (
              navLink("/host/Host-home", "Host Homes")
            )}
          </div>

          {/* Right-side actions */}
          <div className="flex items-center gap-3">
            {isLoggedIn && user?.userType === "host" && (
              <Link
                to="/host/add-home"
                className="hidden sm:inline-flex bg-rose-500 hover:bg-rose-600 text-white px-5 py-2.5 rounded-full font-semibold shadow-lg shadow-rose-200 transition-all duration-300"
              >
                Add Home
              </Link>
            )}

            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center bg-slate-900 text-white px-4 py-2 rounded-full font-semibold hover:bg-slate-700 transition duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center bg-rose-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-rose-600 transition duration-200"
                >
                  Sign up
                </Link>
              </>
            ) : (
              <button
                onClick={logout}
                className="inline-flex items-center justify-center bg-slate-900 text-white px-4 py-2 rounded-full font-semibold hover:bg-slate-700 transition duration-200"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
