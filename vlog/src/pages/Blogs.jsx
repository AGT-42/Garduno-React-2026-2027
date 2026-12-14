import { useState } from "react";
import { useNavigate } from "react-router";
import { api, PATHS } from "../api";
import BlogList from "../components/BlogList";
import Form from "../components/Form";
import Modal from "../components/Modal";
import Status from "../components/Status";
import useApi from "../useApi";
import { blogFields, newestFirst } from "../utils";

export default function Blogs() {
  const { data, error } = useApi(PATHS.blogs);
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();

  if (!data) return <Status error={error} />;

  const createBlog = async (body) => {
    const created = await api(PATHS.blogs, { method: "POST", body });
    navigate(`/Blogs/${created.id}`);
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <h1>Blogs</h1>
        <button onClick={() => setCreating(true)} className="btn">New post</button>
      </div>
      <BlogList blogs={newestFirst(data)} />

      {creating && (
        <Modal title="New post" onClose={() => setCreating(false)}>
          <Form fields={blogFields} submitLabel="Publish" onSubmit={createBlog} />
        </Modal>
      )}
    </>
  );
}
