import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "user", adminCode: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form };
      if (form.role !== "admin") delete payload.adminCode;
      const user = await signup(payload);
      toast.success("Account created");
      navigate(user.role === "admin" ? "/admin" : "/user");
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-4 rounded-2xl border bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="text-2xl font-semibold">Sign Up</h2>
      <input className="w-full rounded-lg border p-2.5" placeholder="Name" required value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
      <input className="w-full rounded-lg border p-2.5" placeholder="Email" type="email" required value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
      <input className="w-full rounded-lg border p-2.5" placeholder="Password" type="password" required value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} />
      <select className="w-full rounded-lg border p-2.5" value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}>
        <option value="user">General User</option>
        <option value="admin">Admin</option>
      </select>
      {form.role === "admin" && <input className="w-full rounded-lg border p-2.5" placeholder="Admin invite code" value={form.adminCode} onChange={(e) => setForm((p) => ({ ...p, adminCode: e.target.value }))} />}
      <button disabled={loading} className="w-full rounded-lg bg-blue-600 py-2.5 font-medium text-white">{loading ? "Please wait..." : "Create Account"}</button>
      <p className="text-sm">Already have an account? <Link className="text-blue-600" to="/login">Login</Link></p>
    </form>
  );
}

