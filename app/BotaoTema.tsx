"use client";

export default function BotaoTema() {
  function alternar() {
    const html = document.documentElement;
    const novo = html.dataset.theme === "dark" ? "light" : "dark";
    html.dataset.theme = novo;
    localStorage.setItem("tema", novo);
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label="Alternar entre tema claro e escuro"
      className="cursor-pointer rounded-lg border border-texto/20 px-3 py-2 hover:border-rosa"
    >
      <span className="dark:hidden">🌙</span>
      <span className="hidden dark:inline">☀️</span>
    </button>
  );
}