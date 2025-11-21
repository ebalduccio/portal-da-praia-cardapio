"use client";

import { MenuCategory } from "@/types/menu";

type CategoryFilterProps = {
  categories: MenuCategory[];
  selectedCategory: string;
  onSelect: (categoryId: string) => void;
  isDarkMode: boolean;
};

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelect,
  isDarkMode,
}: CategoryFilterProps) {
  return (
    <div
      className={`overflow-x-auto rounded-2xl p-2 shadow-xl backdrop-blur-md transition-colors ${
        isDarkMode ? "bg-slate-800/95 border border-slate-700" : "bg-white/95 border border-white/80"
      }`}
    >
      <div className="flex gap-2 pb-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
              selectedCategory === cat.id
                ? isDarkMode
                  ? "bg-sky-600 text-white shadow-lg"
                  : "bg-sky-500 text-white shadow-lg"
                : isDarkMode
                ? "bg-slate-700 text-slate-300 hover:bg-slate-600"
                : "bg-sky-50 text-sky-900 hover:bg-sky-100"
            }`}
          >
            <span className="mr-1">{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
