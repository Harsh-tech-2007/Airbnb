import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import HomeList from "./pages/HomeList";
import HomeDetails from "./pages/HomeDetails";
import Favourites from "./pages/Favourites";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import HostHome from "./pages/HostHome";
import AddHome from "./pages/AddHome";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* User-only (logged in as "user") */}
        <Route
          path="/homes"
          element={
            <ProtectedRoute allowedTypes={["user"]}>
              <HomeList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/homes/:homeId"
          element={
            <ProtectedRoute allowedTypes={["user"]}>
              <HomeDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/favourites"
          element={
            <ProtectedRoute allowedTypes={["user"]}>
              <Favourites />
            </ProtectedRoute>
          }
        />
        <Route
          path="/booking"
          element={
            <ProtectedRoute allowedTypes={["user"]}>
              <Booking />
            </ProtectedRoute>
          }
        />

        {/* Host-only */}
        <Route
          path="/host/Host-home"
          element={
            <ProtectedRoute allowedTypes={["host"]}>
              <HostHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/host/add-home"
          element={
            <ProtectedRoute allowedTypes={["host"]}>
              <AddHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/host/edit-home/:homeId"
          element={
            <ProtectedRoute allowedTypes={["host"]}>
              <AddHome />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
