import { useState } from "react";

export default function Form({ fields, initial = {}, submitLabel, onSubmit }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    // Don't send empty file inputs, so the existing file is kept
    for (const [key, value] of [...data]) {
      if (value instanceof File && !value.name) data.delete(key);
    }

    setBusy(true);
    setError("");
    try {
      await onSubmit(data);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map(({ name, label, type = "text", ...props }) => (
        <label key={name} className="block">
          <span className="text-sm font-medium">{label}</span>
          {type === "textarea" ? (
            <textarea name={name} rows={6} defaultValue={initial[name]} className="input" {...props} />
          ) : (
            <input
              name={name}
              type={type}
              accept={type === "file" ? "image/*" : undefined}
              defaultValue={type === "file" ? undefined : initial[name]}
              className="input"
              {...props}
            />
          )}
        </label>
      ))}
      {error && <p role="alert" className="text-sm text-accent">{error}</p>}
      <button disabled={busy} className="btn w-full">{busy ? "Please wait…" : submitLabel}</button>
    </form>
  );
}
