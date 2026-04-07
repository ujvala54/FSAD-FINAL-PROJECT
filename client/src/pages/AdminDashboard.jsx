import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { CategoryScale, Chart as ChartJS, Legend, LinearScale, BarElement, Tooltip } from "chart.js";
import toast from "react-hot-toast";
import api from "../lib/api";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [issues, setIssues] = useState([]);

  const load = async () => {
    const [aRes, iRes] = await Promise.all([api.get("/analytics/dashboard"), api.get("/issues")]);
    setAnalytics(aRes.data);
    setIssues(iRes.data.items);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/issues/${id}/status`, { status, note: "Updated from admin dashboard" });
    toast.success("Issue updated");
    load();
  };

  const chartData = {
    labels: (analytics?.issueByStatus || []).map((i) => i._id),
    datasets: [{ label: "Issue Count", data: (analytics?.issueByStatus || []).map((i) => i.count), backgroundColor: "#2563eb" }],
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Admin Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <Box label="Avg Rating" value={Number(analytics?.feedback?.avgRating || 0).toFixed(2)} />
        <Box label="Feedback Count" value={analytics?.feedback?.total || 0} />
        <Box label="Issues" value={issues.length} />
      </div>
      <div className="rounded-2xl border bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <h3 className="mb-3 text-lg font-semibold">Issues by Status</h3>
        <Bar data={chartData} />
      </div>
      <div className="rounded-2xl border bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <h3 className="mb-3 text-lg font-semibold">Reported Issues</h3>
        <div className="space-y-3">
          {issues.map((issue) => (
            <div key={issue._id} className="rounded-xl border p-3 dark:border-slate-700">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{issue.title}</p>
                  <p className="text-sm text-slate-500">{issue.location?.address || "No address"}</p>
                </div>
                <select className="rounded-lg border p-2" value={issue.status} onChange={(e) => updateStatus(issue._id, e.target.value)}>
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Box({ label, value }) {
  return (
    <div className="rounded-2xl border bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

