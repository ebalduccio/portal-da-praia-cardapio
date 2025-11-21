"use client";

type EmptyStateProps = {
  searchTerm: string;
  isDarkMode: boolean;
};

export function EmptyState({ searchTerm, isDarkMode }: EmptyStateProps) {
  return (
    <div
      className={`rounded-3xl p-12 text-center ${
        isDarkMode ? "bg-slate-800/50 text-slate-300" : "bg-white/50 text-sky-900/80"
      }`}
    >
      <p className="text-xl">Nenhum item encontrado para &quot;{searchTerm}&quot;</p>
      <p className="mt-2 text-sm">Tente buscar por outro termo</p>
    </div>
  );
}
