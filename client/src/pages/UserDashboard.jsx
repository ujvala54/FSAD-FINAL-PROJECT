import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { io } from "socket.io-client";
import toast from "react-hot-toast";
import api from "../lib/api";

export default function UserDashboard() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await api.get("/issues?mine=true");
      setIssues(data.items);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000");
    socket.on("issue:updated", () => {
      load();
      toast("An issue status was updated");
    });
    return () => socket.disconnect();
  }, []);

  const stats = useMemo(() => ({
    pending: issues.filter((i) => i.status === "pending").length,
    progress: issues.filter((i) => i.status === "in_progress").length,
    resolved: issues.filter((i) => i.status === "resolved").length,
  }), [issues]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Citizen Dashboard</h2>
        <Link to="/report" className="rounded-lg bg-blue-600 px-4 py-2 text-white">Report Issue</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card label="Pending" value={stats.pending} />
        <Card label="In Progress" value={stats.progress} />
        <Card label="Resolved" value={stats.resolved} />
      </div>
      <div className="rounded-2xl border bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <h3 className="mb-4 text-lg font-semibold">My Complaints</h3>
        {loading ? <p>Loading...</p> : (
          <div className="space-y-3">
            {issues.map((issue) => (
              <div key={issue._id} className="rounded-xl border p-3 dark:border-slate-700">
                <div className="flex justify-between gap-3">
                  <h4 className="font-semibold">{issue.title}</h4>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-700">{issue.status}</span>
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{issue.description}</p>
              </div>
            ))}
            {!issues.length && <p className="text-sm text-slate-500">No complaints yet.</p>}
          </div>
        )}
      </div>
    </div>
  );
}

function Card({ label, value }) {
  return (
    <div className="rounded-2xl border bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

