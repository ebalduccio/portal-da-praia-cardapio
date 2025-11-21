"use client";

import { useMemo, useState } from "react";
import { categories, menuSections, specials } from "@/data/menu";
import { BackgroundDecorations } from "./components/BackgroundDecorations";
import { CategoryFilter } from "./components/CategoryFilter";
import { EmptyState } from "./components/EmptyState";
import { FooterNote } from "./components/FooterNote";
import { HeroHeader } from "./components/HeroHeader";
import { MenuSectionsList } from "./components/MenuSectionsList";
import { SearchBar } from "./components/SearchBar";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("todos");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const filteredSections = useMemo(() => {
    return menuSections
      .filter((section) =>
        selectedCategory === "todos" ? true : section.category === selectedCategory,
      )
      .map((section) => ({
        ...section,
        items: section.items.filter(
          (item) =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.desc.toLowerCase().includes(searchTerm.toLowerCase()),
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [searchTerm, selectedCategory]);

  const toggleFavorite = (itemName: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(itemName)) {
        next.delete(itemName);
      } else {
        next.add(itemName);
      }
      return next;
    });
  };

  return (
    <main
      className={`relative isolate min-h-screen overflow-hidden px-4 pb-16 pt-10 transition-colors duration-300 sm:px-8 ${
        isDarkMode ? "bg-slate-900" : ""
      }`}
    >
      <BackgroundDecorations isDarkMode={isDarkMode} />

      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <HeroHeader
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode((prev) => !prev)}
          specials={specials}
        />

        <div className="sticky top-4 z-20 flex flex-col gap-4">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            onClear={() => setSearchTerm("")}
            isDarkMode={isDarkMode}
          />
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={setSelectedCategory}
            isDarkMode={isDarkMode}
          />
        </div>

        <MenuSectionsList
          sections={filteredSections}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          isDarkMode={isDarkMode}
        />

        {filteredSections.length === 0 && (
          <EmptyState searchTerm={searchTerm} isDarkMode={isDarkMode} />
        )}

        <FooterNote isDarkMode={isDarkMode} />
      </div>
    </main>
  );
}
