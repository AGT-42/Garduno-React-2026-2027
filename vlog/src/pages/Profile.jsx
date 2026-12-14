import { useState } from "react";
import { useParams } from "react-router";
import { api, PATHS, session } from "../api";
import Avatar from "../components/Avatar";
import BlogList from "../components/BlogList";
import Form from "../components/Form";
import Modal from "../components/Modal";
import Status from "../components/Status";
import useApi from "../useApi";
import { fullName, newestFirst } from "../utils";

const profileFields = [
  { name: "first_name", label: "First name", required: true },
  { name: "middle_name", label: "Middle name" },
  { name: "last_name", label: "Last name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "bio", label: "Bio", type: "textarea" },
  { name: "avatar", label: "Avatar", type: "file" },
];

export default function Profile() {
  const { id = session.id } = useParams();
  const { data: user, error, reload } = useApi(PATHS.user(id));
  const { data: blogs, error: blogsError } = useApi(PATHS.blogs);
  const [editing, setEditing] = useState(false);

  if (!user || !blogs) return <Status error={error ?? blogsError} />;

  const isMine = String(user.id) === session.id;
  const posts = newestFirst(blogs.filter((blog) => blog.author.id === user.id));

  const updateProfile = async (body) => {
    await api(PATHS.user(id), { method: "PATCH", body });
    await reload();
    setEditing(false);
  };

  return (
    <>
      <div className="flex items-center gap-4">
        <Avatar user={user} />
        <div className="min-w-0 break-words">
          <h1>{fullName(user)}</h1>
          <p className="text-sm text-neutral-500">{user.email}</p>
        </div>
      </div>
      <p className="mt-4 text-sm whitespace-pre-wrap">{user.bio || "No bio."}</p>
      {isMine && <button onClick={() => setEditing(true)} className="btn mt-4">Edit profile</button>}

      <h2 className="mt-8 border-b border-neutral-200 pb-2">{isMine ? "My blogs" : "Blogs"} ({posts.length})</h2>
      <BlogList blogs={posts} />

      {editing && (
        <Modal title="Edit profile" onClose={() => setEditing(false)}>
          <Form fields={profileFields} initial={user} submitLabel="Save changes" onSubmit={updateProfile} />
        </Modal>
      )}
    </>
  );
}
