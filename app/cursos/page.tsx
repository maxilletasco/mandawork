"use client";

import { useState } from "react";
import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "../Navbar";

const fonte = Bricolage_Grotesque({ subsets: ["latin"] });

// Dados de exemplo: depois virão da API
const cursos = [
  { titulo: "Fundamentos da web", icone: "🌐", area: "Front-end", nivel: "Iniciante", horas: 30, modulos: ["HTML e CSS", "JavaScript", "Como funciona o HTTP"] },
  { titulo: "IA aplicada ao desenvolvimento", icone: "🤖", area: "IA", nivel: "Intermediário", horas: 20, modulos: ["Como escrever bons prompts", "Revisão de código com IA", "Testes assistidos"] },
  { titulo: "Back-end com Node", icone: "🗄️", area: "Back-end", nivel: "Intermediário", horas: 40, modulos: ["Rotas e APIs REST", "Banco de dados", "Autenticação"] },
  { titulo: "TypeScript na prática", icone: "🧩", area: "Front-end", nivel: "Intermediário", horas: 25, modulos: ["Tipos básicos", "Interfaces e generics", "TS com React"] },
  { titulo: "Git e trabalho em equipe", icone: "🤝", area: "Soft skills", nivel: "Iniciante", horas: 12, modulos: ["Commits e branches", "Pull requests", "Comunicação no time"] },
  { titulo: "Testes e deploy", icone: "🚀", area: "DevOps", nivel: "Avançado", horas: 35, modulos: ["Testes automatizados", "CI/CD", "Containers"] },
];

const areas = ["Todos", ...new Set(cursos.map((c) => c.area))];

export default function Cursos() {
  const [area, setArea] = useState("Todos");
  const [busca, setBusca] = useState("");

  const filtrados = cursos.filter(
    (c) =>
      (area === "Todos" || c.area === area) &&
      c.titulo.toLowerCase().includes(busca.trim().toLowerCase())
  );

  return (
    <div className={`${fonte.className} flex min-h-screen flex-col bg-fundo text-texto`}>
      <Navbar />

      <main className="flex-1">
        <section className="bg-suave">
          <div className="entrada mx-auto max-w-6xl px-6 py-14">
            <h1 className="text-4xl font-extrabold text-primaria md:text-5xl">Cursos</h1>
            <p className="mt-3 max-w-xl text-lg">Escolha por onde começar e avance no seu ritmo.</p>
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar curso..."
              aria-label="Buscar curso"
              className="mt-6 w-full max-w-md rounded-xl border-2 border-texto/15 bg-fundo px-4 py-3 outline-none focus:border-rosa"
            />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-10">
          <div className="flex flex-wrap gap-3">
            {areas.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setArea(a)}
                aria-pressed={area === a}
                className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition ${
                  area === a ? "bg-destaque text-sobre-destaque" : "bg-suave hover:ring-2 hover:ring-rosa"
                }`}
              >
                {a}
              </button>
            ))}
          </div>

          <ul className="mt-8 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtrados.map((curso) => (
              <li key={curso.titulo} className="revelar">
                <article className="group overflow-hidden rounded-2xl border-2 border-transparent bg-suave transition duration-300 hover:border-rosa hover:[transform:translateY(-6px)]">
                  <div className="flex h-32 items-center justify-center bg-destaque">
                    <span className="text-6xl transition duration-300 group-hover:scale-125" aria-hidden="true">
                      {curso.icone}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-sm font-semibold text-primaria">{curso.area}</p>
                    <h2 className="mt-1 text-xl font-bold">{curso.titulo}</h2>
                    <p className="mt-2 text-sm">{curso.nivel}, {curso.horas} horas</p>

                    <details className="mt-4">
                      <summary className="cursor-pointer font-semibold">Ver conteúdo</summary>
                      <ol className="entrada mt-3 list-decimal space-y-1 pl-5">
                        {curso.modulos.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                      </ol>
                    </details>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          {filtrados.length === 0 && (
            <p className="py-10 text-center">Nenhum curso encontrado. Tente outro nome ou escolha “Todos”.</p>
          )}
        </section>
      </main>

      <footer className="bg-destaque px-6 py-8 text-center text-sm text-sobre-destaque">
        © 2026 Mandawork. Todos os direitos reservados.
      </footer>
    </div>
  );
}