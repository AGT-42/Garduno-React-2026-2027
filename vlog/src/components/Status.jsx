import NotFound from "../pages/NotFound";

export default function Status({ error }) {
  if (error?.status === 404) return <NotFound />;
  return <p className="py-20 text-center text-sm text-neutral-500">{error ? error.message : "Loading…"}</p>;
}
