import { Navigate, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import Auth from "./pages/Auth";
import Blog from "./pages/Blog";
import Blogs from "./pages/Blogs";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";
import Writers from "./pages/Writers";

export default function App() {
  return (
    <Routes>
      <Route path="Auth" element={<Auth />} />
      {/* Everything inside Layout requires a logged-in user */}
      <Route element={<Layout />}>
        <Route index element={<Blogs />} />
        <Route path="Blogs" element={<Navigate to="/" replace />} />
        <Route path="Blogs/:id" element={<Blog />} />
        <Route path="Writers" element={<Writers />} />
        <Route path="MyProfile" element={<Profile />} />
        <Route path="MyProfile/:id" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
