import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1>404</h1>
      <p className="mt-2 mb-6">Page not found.</p>
      <Link to="/" className="btn">Go to blogs</Link>
    </div>
  );
}
