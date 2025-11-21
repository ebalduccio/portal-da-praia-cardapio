"use client";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  isDarkMode: boolean;
};

export function SearchBar({ value, onChange, onClear, isDarkMode }: SearchBarProps) {
  return (
    <div
      className={`rounded-2xl p-4 shadow-xl backdrop-blur-md transition-colors ${
        isDarkMode ? "bg-slate-800/95 border border-slate-700" : "bg-white/95 border border-white/80"
      }`}
    >
      <div className="relative">
        <input
          type="text"
          placeholder="Buscar pratos, bebidas, ingredientes..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full rounded-xl px-5 py-3 pl-12 outline-none ring-2 ring-transparent transition-all focus:ring-sky-500 ${
            isDarkMode
              ? "bg-slate-700 text-white placeholder:text-slate-400"
              : "bg-sky-50/50 text-sky-950 placeholder:text-sky-900/50"
          }`}
        />
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">🔎</span>
        {value && (
          <button
            onClick={onClear}
            className={`absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 transition-colors hover:bg-sky-100 ${
              isDarkMode ? "text-slate-400 hover:bg-slate-600" : ""
            }`}
            aria-label="Limpar busca"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
