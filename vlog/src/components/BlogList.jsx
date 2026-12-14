import { Link } from "react-router";
import { formatDate, fullName, mediaUrl } from "../utils";

export default function BlogList({ blogs }) {
  if (!blogs.length) return <p className="text-sm text-neutral-500">No blogs found.</p>;

  return (
    <ul className="divide-y divide-neutral-200">
      {blogs.map((blog) => (
        <li key={blog.id}>
          <Link to={`/Blogs/${blog.id}`} className="group block py-6 break-words">
            {blog.image && <img src={mediaUrl(blog.image)} alt="" className="mb-3 h-52 w-full rounded object-cover" />}
            <h2 className="group-hover:text-accent">{blog.title}</h2>
            <p className="text-xs text-neutral-500">{fullName(blog.author)} · {formatDate(blog.created_at)}</p>
            <p className="mt-2 line-clamp-2 text-sm text-neutral-700">{blog.content}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
