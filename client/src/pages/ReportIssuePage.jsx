import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import api from "../lib/api";

export default function ReportIssuePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    serviceType: "roads",
    address: "",
    lat: 12.9716,
    lng: 77.5946,
    image: null,
  });

  const markerPos = useMemo(() => [Number(form.lat) || 0, Number(form.lng) || 0], [form.lat, form.lng]);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === "image") return;
        fd.append(key, value);
      });
      if (form.image) fd.append("image", form.image);
      await api.post("/issues", fd, { headers: { "Content-Type": "multipart/form-data" } });
      toast.success("Issue submitted");
      navigate("/user");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit issue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={submit} className="space-y-3 rounded-2xl border bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
        <h2 className="text-2xl font-semibold">Report Public Service Issue</h2>
        <input required className="w-full rounded-lg border p-2.5" placeholder="Issue title" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
        <textarea className="w-full rounded-lg border p-2.5" rows={4} placeholder="Describe the issue" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />
        <select className="w-full rounded-lg border p-2.5" value={form.serviceType} onChange={(e) => setForm((p) => ({ ...p, serviceType: e.target.value }))}>
          <option value="roads">Roads</option>
          <option value="water">Water</option>
          <option value="electricity">Electricity</option>
          <option value="drainage">Drainage</option>
          <option value="transport">Transport</option>
          <option value="other">Other</option>
        </select>
        <input className="w-full rounded-lg border p-2.5" placeholder="Address" value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} />
        <div className="grid grid-cols-2 gap-3">
          <input className="rounded-lg border p-2.5" type="number" step="0.0001" placeholder="Latitude" value={form.lat} onChange={(e) => setForm((p) => ({ ...p, lat: e.target.value }))} />
          <input className="rounded-lg border p-2.5" type="number" step="0.0001" placeholder="Longitude" value={form.lng} onChange={(e) => setForm((p) => ({ ...p, lng: e.target.value }))} />
        </div>
        <input className="w-full rounded-lg border p-2.5" type="file" accept="image/*" onChange={(e) => setForm((p) => ({ ...p, image: e.target.files?.[0] || null }))} />
        <button disabled={loading} className="w-full rounded-lg bg-blue-600 py-2.5 text-white">{loading ? "Submitting..." : "Submit Complaint"}</button>
      </form>

      <div className="rounded-2xl border bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
        <p className="mb-2 text-sm font-medium">Location Preview</p>
        <MapContainer center={markerPos} zoom={13} className="h-[400px] w-full rounded-xl">
          <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Marker position={markerPos} />
        </MapContainer>
      </div>
    </div>
  );
}

