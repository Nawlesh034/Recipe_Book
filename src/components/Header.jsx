export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-white/70 backdrop-blur border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Taylor's Smart Recipe Helper
        </h1>
        <span className="text-xs text-slate-500 hidden md:block">
          Powered by TheMealDB
        </span>
      </div>
    </header>
  );
}
