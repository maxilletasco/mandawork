"use client";

import { useState } from "react";
import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "../Navbar";

const fonte = Bricolage_Grotesque({ subsets: ["latin"] });

type Etapa = { titulo: string; icone: string; topicos: string[] };

// Dados de exemplo: depois virão da API
const trilhas: Record<string, Etapa[]> = {
  "Back-end": [
    { titulo: "Internet", icone: "🌐", topicos: ["HTTP", "DNS", "Hospedagem"] },
    { titulo: "Linguagem", icone: "💻", topicos: ["JavaScript", "TypeScript", "Python"] },
    { titulo: "Git", icone: "🌿", topicos: ["Commits", "Branches", "GitHub"] },
    { titulo: "Banco de dados", icone: "🗄️", topicos: ["SQL", "PostgreSQL", "Modelagem"] },
    { titulo: "APIs", icone: "🔌", topicos: ["REST", "JSON", "Autenticação"] },
    { titulo: "Deploy", icone: "🚀", topicos: ["Docker", "CI/CD", "Nuvem"] },
  ],
  "Front-end": [
    { titulo: "HTML", icone: "🧱", topicos: ["Semântica", "Formulários", "Acessibilidade"] },
    { titulo: "CSS", icone: "🎨", topicos: ["Flexbox", "Grid", "Tailwind"] },
    { titulo: "JavaScript", icone: "⚡", topicos: ["DOM", "Fetch", "ES Modules"] },
    { titulo: "React", icone: "⚛️", topicos: ["Componentes", "Estado", "Hooks"] },
    { titulo: "Next.js", icone: "▲", topicos: ["Rotas", "Renderização", "Deploy"] },
  ],
};

// deslocamento horizontal que faz o caminho em zigue-zague
const curva = ["translate-x-0", "translate-x-10", "translate-x-0", "-translate-x-10"];

export default function Trilhas() {
  const [nome, setNome] = useState("Back-end");
  // quantas etapas foram concluídas em cada trilha
  const [progresso, setProgresso] = useState<Record<string, number>>({});
  const [aberta, setAberta] = useState(0);

  const etapas = trilhas[nome];
  const feitas = progresso[nome] ?? 0;

  function concluir(i: number) {
    setProgresso({ ...progresso, [nome]: i + 1 });
    setAberta(i + 1);
  }

  return (
    <div className={`${fonte.className} flex min-h-screen flex-col bg-fundo text-texto`}>
      <Navbar />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
        <div className="entrada">
          <h1 className="text-4xl font-extrabold text-primaria">Trilhas de carreira</h1>
          <div className="mt-5 flex gap-3">
            {Object.keys(trilhas).map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={nome === t}
                onClick={() => {
                  setNome(t);
                  setAberta(progresso[t] ?? 0);
                }}
                className={`cursor-pointer rounded-full px-5 py-2 font-semibold ${nome === t ? "bg-destaque text-sobre-destaque" : "bg-suave"}`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-suave p-5">
            <p className="font-bold">
              {feitas} de {etapas.length} etapas, {feitas * 50} XP
            </p>
            <div className="mt-3 h-4 overflow-hidden rounded-full bg-fundo">
              <div
                className="h-full rounded-full bg-rosa transition-all duration-700"
                style={{ width: `${(feitas / etapas.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <ol key={nome} className="relative mt-10 space-y-10">
          {/* linha central, como no roadmap */}
          <div aria-hidden="true" className="absolute inset-y-0 left-1/2 border-l-4 border-dashed border-primaria/30" />

          {etapas.map((etapa, i) => {
            const concluida = i < feitas;
            const atual = i === feitas;
            return (
              <li key={etapa.titulo} className="revelar relative flex flex-col items-center">
                <div className={`flex flex-col items-center transition ${curva[i % 4]}`}>
                  <button
                    type="button"
                    onClick={() => setAberta(i)}
                    aria-label={`Abrir etapa ${etapa.titulo}`}
                    className={`h-20 w-24 cursor-pointer rounded-[50%] text-3xl shadow-[0_8px_0_rgba(0,0,0,0.25)] transition hover:scale-110 active:translate-y-2 active:shadow-none ${
                      concluida ? "bg-primaria" : atual ? "bg-destaque ring-4 ring-rosa" : "bg-suave grayscale"
                    }`}
                  >
                    {concluida ? "⭐" : etapa.icone}
                  </button>
                  <h2 className="mt-4 rounded-lg bg-fundo px-3 font-bold">{etapa.titulo}</h2>
                </div>

                {aberta === i && (
                  <div className="entrada mt-3 w-full max-w-md rounded-2xl border-2 border-primaria bg-fundo p-5 text-center">
                    <ul className="flex flex-wrap justify-center gap-2">
                      {etapa.topicos.map((t) => (
                        <li key={t} className="rounded-lg bg-suave px-3 py-1 text-sm font-semibold">{t}</li>
                      ))}
                    </ul>
                    {atual ? (
                      <button
                        type="button"
                        onClick={() => concluir(i)}
                        className="mt-4 cursor-pointer rounded-lg bg-destaque px-5 py-2 font-bold text-sobre-destaque"
                      >
                        Concluir etapa (+50 XP)
                      </button>
                    ) : (
                      <p className="mt-4 text-sm">{concluida ? "Etapa concluída" : "Conclua as etapas anteriores para liberar"}</p>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <p className={`mt-12 text-center text-6xl ${feitas === etapas.length ? "flutuar" : "opacity-40 grayscale"}`}>
          🏆
        </p>
      </main>

      <footer className="bg-destaque px-6 py-8 text-center text-sm text-sobre-destaque">
        © 2026 Mandawork. Todos os direitos reservados.
      </footer>
    </div>
  );
}