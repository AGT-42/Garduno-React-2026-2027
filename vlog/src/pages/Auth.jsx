import { useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { api, PATHS, session } from "../api";
import Form from "../components/Form";

const loginFields = [
  { name: "email", label: "Email", type: "email", required: true },
  { name: "password", label: "Password", type: "password", required: true },
];

const registerFields = [
  { name: "first_name", label: "First name", required: true },
  { name: "middle_name", label: "Middle name" },
  { name: "last_name", label: "Last name", required: true },
  ...loginFields,
];

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  if (session.token) return <Navigate to="/" replace />;

  const handleSubmit = async (formData) => {
    const values = Object.fromEntries(formData);
    if (!isLogin) await api(PATHS.register, { method: "POST", body: values });

    const data = await api(PATHS.login, { method: "POST", body: { email: values.email, password: values.password } });
    session.save({ access: data.access, id: data.id ?? data.user.id });
    navigate("/");
  };

  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <p className="mb-8 text-lg font-bold">Penny</p>
      <h1 className="mb-6">{isLogin ? "Log in to your account" : "Register an account"}</h1>
      <Form
        key={isLogin}
        fields={isLogin ? loginFields : registerFields}
        submitLabel={isLogin ? "Log in" : "Register"}
        onSubmit={handleSubmit}
      />
      <button onClick={() => setIsLogin(!isLogin)} className="mt-4 text-sm hover:text-accent">
        {isLogin ? "Register an account" : "Log in to an existing account"}
      </button>
    </div>
  );
}
