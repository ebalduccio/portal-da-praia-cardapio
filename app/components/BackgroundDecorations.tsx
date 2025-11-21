"use client";

type BackgroundDecorationsProps = {
  isDarkMode: boolean;
};

export function BackgroundDecorations({ isDarkMode }: BackgroundDecorationsProps) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className={`absolute -left-24 top-0 h-64 w-64 rounded-full blur-3xl transition-colors ${
          isDarkMode ? "bg-sky-900/30" : "bg-sky-200/50"
        }`}
      />
      <div
        className={`absolute right-8 top-10 h-80 w-80 rounded-full blur-3xl transition-colors ${
          isDarkMode ? "bg-orange-900/20" : "bg-orange-200/40"
        }`}
      />
      <div
        className={`absolute bottom-0 left-1/3 h-72 w-72 rounded-full blur-3xl transition-colors ${
          isDarkMode ? "bg-cyan-900/20" : "bg-cyan-200/40"
        }`}
      />
    </div>
  );
}
