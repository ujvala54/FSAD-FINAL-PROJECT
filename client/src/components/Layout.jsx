import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-lg font-bold">Smart City</Link>
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="rounded-lg border px-3 py-1.5 text-sm">{theme === "dark" ? "Light" : "Dark"}</button>
            {user ? (
              <>
                <span className="hidden text-sm md:block">{user.name} ({user.role})</span>
                <button
                  onClick={() => {
                    logout();
                    navigate("/login");
                  }}
                  className="rounded-lg bg-red-500 px-3 py-1.5 text-sm text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm text-white">Login</Link>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
    </div>
  );
}

