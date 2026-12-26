export default function DetailModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#f4f3ef] p-6 text-zinc-900 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <span className="font-semibold text-zinc-800">{item.tag}</span>
          <span>{item.date}</span>
        </div>
        <h3 className="mt-3 text-2xl font-bold tracking-tight">{item.title}</h3>
        <p className="mt-4 text-sm leading-relaxed text-zinc-700">
          {item.detail || item.summary}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 cursor-pointer rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}