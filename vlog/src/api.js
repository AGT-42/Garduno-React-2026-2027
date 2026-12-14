export const API_URL = "https://lqh1wsct-8000.asse.devtunnels.ms/";

// Every backend route lives here. Edit these to match your API.
export const PATHS = {
  login: "api/auth/login/",
  register: "api/auth/register/",
  users: "api/users/",
  user: (id) => `api/users/${id}/`,
  blogs: "api/blogs/",
  blog: (id) => `api/blogs/${id}/`,
};

export const session = {
  get token() {
    return localStorage.getItem("access");
  },
  get id() {
    return localStorage.getItem("id");
  },
  save({ access, id }) {
    localStorage.setItem("access", access);
    localStorage.setItem("id", id);
  },
  clear() {
    localStorage.removeItem("access");
    localStorage.removeItem("id");
  },
};

export async function api(path, { method = "GET", body } = {}) {
  const { token } = session;
  const isForm = body instanceof FormData;

  const res = await fetch(API_URL + path, {
    method,
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(body && !isForm && { "Content-Type": "application/json" }),
    },
    body: isForm ? body : body && JSON.stringify(body),
  });

  // Expired or invalid token: send the user back to login
  if (res.status === 401 && token) {
    session.clear();
    window.location.assign("/Auth");
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const message = data?.detail ?? Object.entries(data ?? {}).map(([key, value]) => `${key}: ${[value].flat().join(" ")}`).join(" · ");
    throw Object.assign(new Error(message || `Request failed (${res.status})`), { status: res.status });
  }
  return data;
}
