"use client";

import { MenuSection } from "@/types/menu";

type MenuSectionsListProps = {
  sections: MenuSection[];
  isDarkMode: boolean;
  favorites: Set<string>;
  onToggleFavorite: (itemName: string) => void;
};

export function MenuSectionsList({
  sections,
  isDarkMode,
  favorites,
  onToggleFavorite,
}: MenuSectionsListProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {sections.map((section) => (
        <section
          key={section.title}
          className={`relative overflow-hidden rounded-3xl p-6 shadow-xl transition-all duration-300 hover:shadow-2xl ${
            isDarkMode ? "border border-slate-700 bg-slate-800/80" : "border border-white/80 bg-white/80"
          }`}
        >
          <div
            className={`pointer-events-none absolute inset-0 transition-opacity ${
              isDarkMode ? "opacity-20" : "bg-gradient-to-br " + section.accent
            }`}
          />
          <div className="relative space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-3xl">{section.icon}</span>
                  <h3 className={`text-2xl font-semibold ${isDarkMode ? "text-white" : "text-sky-950"}`}>
                    {section.title}
                  </h3>
                </div>
                {section.note ? (
                  <p className={`text-sm ${isDarkMode ? "text-slate-300" : "text-sky-900/80"}`}>
                    {section.note}
                  </p>
                ) : null}
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide shadow-sm ${
                  isDarkMode ? "bg-slate-700/70 text-sky-300" : "bg-white/70 text-sky-900"
                }`}
              >
                Praia
              </span>
            </div>

            <div className="space-y-3">
              {section.items.map((item) => (
                <div
                  key={item.name}
                  className={`group flex items-start justify-between gap-4 rounded-2xl p-4 shadow-sm transition-all hover:scale-[1.02] hover:shadow-md ${
                    isDarkMode
                      ? "border border-slate-700 bg-slate-700/50 shadow-sky-900/20"
                      : "border border-white/70 bg-white/70 shadow-sky-100"
                  }`}
                >
                  <div className="flex-1">
                    <div className="mb-1 flex items-center gap-2">
                      <p className={`font-semibold ${isDarkMode ? "text-white" : "text-sky-950"}`}>
                        {item.name}
                      </p>
                      {item.isVegetarian && (
                        <span
                          className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-bold text-green-700"
                          title="Vegetariano"
                        >
                          🥒
                        </span>
                      )}
                      {item.isSpicy && (
                        <span
                          className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700"
                          title="Picante"
                        >
                          🌶️
                        </span>
                      )}
                      {item.isNew && (
                        <span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">
                          NOVO
                        </span>
                      )}
                    </div>
                    <p className={`text-sm ${isDarkMode ? "text-slate-300" : "text-sky-900/80"}`}>
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                        isDarkMode
                          ? "bg-orange-900/30 text-orange-300 ring-orange-800/50"
                          : "bg-orange-50 text-sky-900 ring-white/70"
                      }`}
                    >
                      {item.price}
                    </span>
                    {/* <button
                      onClick={() => onToggleFavorite(item.name)}
                      className={`rounded-full p-2 transition-all hover:scale-110 active:scale-95 ${
                        favorites.has(item.name)
                          ? "text-red-500"
                          : isDarkMode
                          ? "text-slate-500 hover:text-red-400"
                          : "text-gray-400 hover:text-red-500"
                      }`}
                      aria-label="Adicionar aos favoritos"
                    >
                      {favorites.has(item.name) ? "❤️" : "🤍"}
                    </button> */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
