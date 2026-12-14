import { Link, Navigate, NavLink, Outlet, useNavigate } from "react-router";
import { session } from "../api";

const links = [
  { to: "/", label: "Blogs" },
  { to: "/Writers", label: "Writers" },
  { to: "/MyProfile", label: "My Profile" },
];

export default function Layout() {
  const navigate = useNavigate();

  if (!session.token) return <Navigate to="/Auth" replace />;

  const logout = () => {
    session.clear();
    navigate("/Auth");
  };

  return (
    <>
      <header className="border-b border-neutral-200">
        <nav className="mx-auto flex max-w-2xl flex-wrap items-center gap-4 p-4 text-sm">
          <Link to="/" className="mr-auto text-lg font-bold">Penny</Link>
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? "text-accent" : "hover:text-accent")}>
              {label}
            </NavLink>
          ))}
          <button onClick={logout} className="text-neutral-500 hover:text-accent">Log out</button>
        </nav>
      </header>
      <main className="mx-auto max-w-2xl px-4 py-8">
        <Outlet />
      </main>
    </>
  );
}
