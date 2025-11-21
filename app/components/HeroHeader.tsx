"use client";

import Image from "next/image";
import { MenuItem } from "@/types/menu";

type HeroHeaderProps = {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  specials: MenuItem[];
};

export function HeroHeader({ isDarkMode, onToggleTheme, specials }: HeroHeaderProps) {
  return (
    <header
      className={`relative overflow-hidden rounded-3xl px-6 py-10 shadow-2xl transition-all duration-300 sm:px-10 ${
        isDarkMode ? "glass-surface-dark" : "glass-surface"
      }`}
    >
      <div
        className={`absolute inset-0 transition-opacity ${
          isDarkMode
            ? "bg-gradient-to-r from-slate-800/80 via-slate-800/60 to-cyan-900/40"
            : "bg-gradient-to-r from-white/60 via-white/30 to-cyan-100/40"
        }`}
      />

      <button
        onClick={onToggleTheme}
        className={`absolute right-4 top-4 shrink-0 rounded-full p-3 shadow-lg transition-all hover:scale-110 active:scale-95 ${
          isDarkMode ? "bg-slate-700 text-yellow-300" : "bg-white/90 text-sky-900"
        }`}
        aria-label="Alternar tema"
      >
        {isDarkMode ? "🌙" : "☀️"}
      </button>

      <div className="relative flex flex-col items-center gap-6 text-center">
        <Image
          src="/images/logo.png"
          alt="Logo Portal da Praia"
          width={500}
          height={500}
          className="h-32 w-32 rounded-full object-contain sm:h-40 sm:w-40"
          priority
        />
        <div className="space-y-2">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
              isDarkMode ? "text-sky-300" : "text-sky-800/80"
            }`}
          >
            Cardápio oficial
          </p>
          <h1
            className={`text-4xl font-bold transition-colors sm:text-5xl ${
              isDarkMode ? "text-white" : "text-sky-950"
            }`}
          >
            Portal da Praia
          </h1>
          <p
            className={`text-base transition-colors ${
              isDarkMode ? "text-slate-200" : "text-sky-900/80"
            }`}
          >
            Bar e restaurante à beira-mar em Salvador. Mariscos frescos, moquecas e
            drinks tropicais.
          </p>
        </div>
      </div>

      <div
        className={`mt-4 grid w-full gap-3 text-sm sm:grid-cols-2 sm:gap-6 ${
          isDarkMode ? "text-slate-300" : "text-sky-900/80"
        }`}
      >
        <div
          className={`rounded-2xl px-4 py-3 shadow-sm transition-colors ${
            isDarkMode
              ? "border border-slate-700 bg-slate-800/70 shadow-sky-900/20"
              : "border border-white/70 bg-white/70 shadow-sky-100"
          }`}
        >
          <p
            className={`text-xs uppercase tracking-[0.15em] ${
              isDarkMode ? "text-sky-400" : "text-sky-800/70"
            }`}
          >
            Endereço
          </p>
          <p className={`font-semibold ${isDarkMode ? "text-white" : "text-sky-950"}`}>
            Avenida Luiz Tarquínio, 38 - de frente à praia - Salvador
          </p>
        </div>
        <div
          className={`rounded-2xl px-4 py-3 shadow-sm transition-colors ${
            isDarkMode
              ? "border border-slate-700 bg-slate-800/70 shadow-sky-900/20"
              : "border border-white/70 bg-white/70 shadow-sky-100"
          }`}
        >
          <p
            className={`text-xs uppercase tracking-[0.15em] ${
              isDarkMode ? "text-sky-400" : "text-sky-800/70"
            }`}
          >
            Horários
          </p>
          <p className={`font-semibold ${isDarkMode ? "text-white" : "text-sky-950"}`}>
            Todos os dias, 8h às 18h
          </p>
        </div>
      </div>

      <div
        className={`mt-6 rounded-3xl p-6 shadow-lg transition-colors ${
          isDarkMode
            ? "border border-slate-700 bg-slate-800/80 shadow-sky-900/20"
            : "border border-white/80 bg-white/80 shadow-sky-100"
        }`}
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-sky-950"}`}>
            Sugestões do chef
          </h2>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              isDarkMode ? "bg-sky-900/50 text-sky-300" : "bg-sky-100 text-sky-900"
            }`}
          >
            Praia + mar
          </span>
        </div>
        <div className="space-y-4">
          {specials.map((item) => (
            <div key={item.name} className="flex gap-3">
              <div className="h-10 w-1 rounded-full bg-gradient-to-b from-sky-400 to-cyan-500" />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <p className={`font-semibold ${isDarkMode ? "text-white" : "text-sky-950"}`}>
                      {item.name}
                    </p>
                    {item.isNew && (
                      <span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">
                        NOVO
                      </span>
                    )}
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                      isDarkMode ? "bg-slate-700 text-sky-300" : "bg-sky-50 text-sky-900"
                    }`}
                  >
                    {item.price}
                  </span>
                </div>
                <p className={`text-sm ${isDarkMode ? "text-slate-300" : "text-sky-900/80"}`}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
