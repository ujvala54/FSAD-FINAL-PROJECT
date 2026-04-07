import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form);
      toast.success("Welcome back!");
      navigate(user.role === "admin" ? "/admin" : "/user");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-4 rounded-2xl border bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="text-2xl font-semibold">Login</h2>
      <input className="w-full rounded-lg border p-2.5" placeholder="Email" type="email" required value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
      <input className="w-full rounded-lg border p-2.5" placeholder="Password" type="password" required value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} />
      <button disabled={loading} className="w-full rounded-lg bg-blue-600 py-2.5 font-medium text-white">{loading ? "Please wait..." : "Login"}</button>
      <p className="text-sm">No account? <Link className="text-blue-600" to="/signup">Create one</Link></p>
    </form>
  );
}

