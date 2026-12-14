import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { api, PATHS, session } from "../api";
import Form from "../components/Form";
import Modal from "../components/Modal";
import Status from "../components/Status";
import useApi from "../useApi";
import { blogFields, formatDate, fullName, mediaUrl } from "../utils";

export default function Blog() {
  const { id } = useParams();
  const { data: blog, error, reload } = useApi(PATHS.blog(id));
  const [editing, setEditing] = useState(false);
  const navigate = useNavigate();

  if (!blog) return <Status error={error} />;

  const isMine = String(blog.author.id) === session.id;

  const updateBlog = async (body) => {
    await api(PATHS.blog(id), { method: "PATCH", body });
    await reload();
    setEditing(false);
  };

  const deleteBlog = async () => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await api(PATHS.blog(id), { method: "DELETE" });
      navigate("/");
    } catch (err) {
      window.alert(err.message);
    }
  };

  return (
    <article>
      <h1 className="break-words">{blog.title}</h1>
      <p className="mt-1 text-sm text-neutral-500">
        <Link to={`/MyProfile/${blog.author.id}`} className="hover:text-accent">{fullName(blog.author)}</Link>
        {" "}· Created {formatDate(blog.created_at)} · Updated {formatDate(blog.updated_at)}
      </p>
      {isMine && (
        <div className="mt-4 flex gap-2">
          <button onClick={() => setEditing(true)} className="btn">Edit</button>
          <button onClick={deleteBlog} className="btn">Delete</button>
        </div>
      )}
      {blog.image && <img src={mediaUrl(blog.image)} alt="" className="mt-6 w-full rounded" />}
      <p className="mt-6 leading-relaxed break-words whitespace-pre-wrap">{blog.content}</p>

      {editing && (
        <Modal title="Edit post" onClose={() => setEditing(false)}>
          <Form fields={blogFields} initial={blog} submitLabel="Save changes" onSubmit={updateBlog} />
        </Modal>
      )}
    </article>
  );
}
