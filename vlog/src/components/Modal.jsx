export default function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-10 flex overflow-y-auto bg-black/50 p-4">
      <div role="dialog" aria-label={title} className="m-auto w-full max-w-lg rounded bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2>{title}</h2>
          <button onClick={onClose} aria-label="Close" className="text-2xl hover:text-accent">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}
