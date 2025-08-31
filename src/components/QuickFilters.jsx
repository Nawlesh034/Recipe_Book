export default function QuickFilters({ value, onChange }) {
  const options = [
    { key: "all", label: "All" },
    { key: "salad", label: "🥗 Salad" },
    { key: "soup", label: "🍲 Soup" },
    { key: "sandwich", label: "🥪 Sandwich" },
  ];

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2">
      {options.map((o) => (
        <button
          key={o.key}
          onClick={() => onChange(o.key)}
          className={`px-3 py-1.5 rounded-full border text-sm transition ${
            value === o.key
              ? "bg-slate-900 text-white border-slate-900"
              : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
