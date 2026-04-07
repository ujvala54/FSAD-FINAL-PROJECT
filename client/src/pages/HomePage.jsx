import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
        <h1 className="text-3xl font-bold md:text-4xl">Smart City Management System</h1>
        <p className="mt-3 max-w-2xl text-blue-100">
          Manage public services, monitor infrastructure, report civic issues, and track resolution in real time.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {!user && (
            <>
              <Link className="rounded-lg bg-white px-4 py-2 font-medium text-blue-700" to="/signup">Get Started</Link>
              <Link className="rounded-lg border border-white px-4 py-2 font-medium" to="/login">Login</Link>
            </>
          )}
          {user?.role === "user" && <Link to="/report" className="rounded-lg bg-white px-4 py-2 font-medium text-blue-700">Report an Issue</Link>}
          {user?.role === "admin" && <Link to="/admin" className="rounded-lg bg-white px-4 py-2 font-medium text-blue-700">Open Admin Dashboard</Link>}
        </div>
      </section>
    </div>
  );
}

