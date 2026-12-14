import { API_URL } from "./api";

export const fullName = (user) => [user.first_name, user.middle_name, user.last_name].filter(Boolean).join(" ");

export const formatDate = (value) => new Date(value).toLocaleDateString("en-US", { dateStyle: "medium" });

// Handles both absolute and relative (/media/...) file URLs
export const mediaUrl = (path) => path && new URL(path, API_URL).href;

export const newestFirst = (blogs) => [...blogs].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

export const blogFields = [
  { name: "title", label: "Title", required: true },
  { name: "content", label: "Content", type: "textarea", required: true },
  { name: "image", label: "Cover image", type: "file" },
];
