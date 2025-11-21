"use client";

type FooterNoteProps = {
  isDarkMode: boolean;
};

export function FooterNote({ isDarkMode }: FooterNoteProps) {
  return (
    <footer className={`text-center text-sm transition-colors ${isDarkMode ? "text-slate-400" : "text-sky-900/80"}`}>
      Portal da Praia — Cardápio sujeito a disponibilidade diária de mariscos frescos.
    </footer>
  );
}
