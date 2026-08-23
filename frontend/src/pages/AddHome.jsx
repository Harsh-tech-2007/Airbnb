import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import api from "../api/axios";

export default function AddHome() {
  const navigate = useNavigate();
  const { homeId } = useParams();
  const [searchParams] = useSearchParams();
  const editing = searchParams.get("editing") === "true";

  const [form, setForm] = useState({
    house_name: "",
    price: "",
    location: "",
    rating: "",
    photoUrl: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // If editing, load existing home data
  useEffect(() => {
    if (editing && homeId) {
      api.get(`/host/edit-home/${homeId}`).then((res) => {
        const h = res.data.home;
        setForm({
          house_name: h.house_name,
          price: h.price,
          location: h.location,
          rating: h.rating,
          photoUrl: h.photoUrl || "",
        });
      });
    }
  }, [editing, homeId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (editing && homeId) {
        await api.post("/host/edit-home", { ...form, id: homeId });
        navigate("/host/Host-home");
      } else {
        await api.post("/host/add-home", form);
        setSuccess(true);
      }
    } catch (err) {
      setError("Failed to save home. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-slate-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-10 text-center max-w-md w-full">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-slate-900">Home Listed!</h2>
          <p className="text-slate-500 mt-2">Your home has been successfully added.</p>
          <div className="flex gap-3 mt-6 justify-center">
            <button
              onClick={() => { setSuccess(false); setForm({ house_name: "", price: "", location: "", rating: "", photoUrl: "" }); }}
              className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full font-semibold transition"
            >
              Add Another
            </button>
            <button
              onClick={() => navigate("/host/Host-home")}
              className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-full font-semibold transition"
            >
              View My Homes
            </button>
          </div>
        </div>
      </div>
    );
  }

  const fields = [
    { name: "house_name", label: "House Name", type: "text", placeholder: "Sunset Villa" },
    { name: "price", label: "Price per Night ($)", type: "number", placeholder: "129" },
    { name: "location", label: "Location", type: "text", placeholder: "Goa, India" },
    { name: "rating", label: "Rating (1–5)", type: "number", placeholder: "4.5" },
    { name: "photoUrl", label: "Photo URL", type: "url", placeholder: "https://..." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-slate-100 flex items-center justify-center px-4 py-10">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 w-full max-w-lg p-8">
        <div className="text-center mb-8">
          <span className="text-4xl">{editing ? "✏️" : "🏡"}</span>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">
            {editing ? "Edit Home" : "List Your Home"}
          </h2>
          <p className="text-slate-500 mt-1">
            {editing ? "Update the details below" : "Fill in the details to list your property"}
          </p>
        </div>

        {error && (
          <p className="bg-red-50 border border-red-200 rounded-2xl p-3 mb-5 text-red-600 text-sm">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {fields.map(({ name, label, type, placeholder }) => (
            <div key={name}>
              <label className="block text-sm font-semibold text-slate-700 mb-1">{label}</label>
              <input
                type={type}
                name={name}
                value={form[name]}
                onChange={handleChange}
                required={name !== "photoUrl"}
                placeholder={placeholder}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
          ))}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate("/host/Host-home")}
              className="flex-1 border border-slate-300 text-slate-600 hover:bg-slate-50 py-3 rounded-full font-semibold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white py-3 rounded-full font-semibold shadow-lg shadow-rose-200 transition"
            >
              {loading ? "Saving…" : editing ? "Save Changes" : "List Home"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
