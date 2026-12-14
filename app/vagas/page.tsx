"use client";

import { useState } from "react";
import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "../Navbar";

const fonte = Bricolage_Grotesque({ subsets: ["latin"] });

// Vagas fictícias: depois virão da API
const vagas = [
  { id: 1, cargo: "Estágio Front-end", empresa: "Cacto Digital", local: "Remoto", salario: "R$ 1.800", skills: ["HTML", "CSS", "JavaScript", "React"] },
  { id: 2, cargo: "Dev Back-end Júnior", empresa: "Duna Sistemas", local: "Híbrido, Natal", salario: "R$ 3.500", skills: ["Node.js", "SQL", "Git", "Docker"] },
  { id: 3, cargo: "Dev Full Stack Júnior", empresa: "PetAmigo", local: "Remoto", salario: "R$ 4.000", skills: ["TypeScript", "React", "Node.js", "SQL", "Git"] },
  { id: 4, cargo: "Estágio em Dados", empresa: "Maré Analytics", local: "Remoto", salario: "R$ 1.600", skills: ["Python", "SQL", "Excel"] },
  { id: 5, cargo: "Trainee DevOps", empresa: "Nuvem Potiguar", local: "Presencial, Natal", salario: "R$ 2.800", skills: ["Linux", "Docker", "CI/CD", "Git"] },
];

// Skills de exemplo do usuário: depois virão do perfil
const minhasIniciais = ["HTML", "CSS", "JavaScript", "React", "Git"];
const todasSkills = [...new Set(vagas.flatMap((v) => v.skills))].sort();

export default function Vagas() {
  const [minhas, setMinhas] = useState(minhasIniciais);
  const [busca, setBusca] = useState("");

  function alternar(skill: string) {
    setMinhas(minhas.includes(skill) ? minhas.filter((s) => s !== skill) : [...minhas, skill]);
  }

  const termo = busca.trim().toLowerCase();
  const lista = vagas
    .filter((v) => `${v.cargo} ${v.empresa} ${v.skills.join(" ")}`.toLowerCase().includes(termo))
    .map((v) => ({
      ...v,
      match: Math.round((v.skills.filter((s) => minhas.includes(s)).length / v.skills.length) * 100),
    }))
    .sort((a, b) => b.match - a.match);

  const chip = (ativa: boolean) =>
    `rounded-md border-2 px-2 py-1 text-xs font-bold ${ativa ? "border-destaque bg-destaque text-sobre-destaque" : "border-texto/20"}`;

  return (
    <div className={`${fonte.className} flex min-h-screen flex-col bg-fundo text-texto`}>
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
        <div className="entrada">
          <h1 className="text-4xl font-extrabold text-primaria">Vagas</h1>
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por cargo, empresa ou skill..."
            aria-label="Buscar vaga"
            className="mt-5 w-full rounded-xl border-2 border-texto/15 bg-fundo px-4 py-3 outline-none focus:border-rosa"
          />
          <div className="mt-5 rounded-2xl bg-suave p-5">
            <h2 className="font-bold">Minhas skills (toque para marcar)</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {todasSkills.map((s) => (
                <button key={s} type="button" aria-pressed={minhas.includes(s)} onClick={() => alternar(s)} className={`cursor-pointer ${chip(minhas.includes(s))}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul className="mt-8 space-y-4">
          {lista.map((vaga) => (
            <li key={vaga.id} className="revelar">
              <article className="flex flex-col gap-4 rounded-2xl border-2 border-transparent bg-suave p-5 transition hover:border-rosa md:flex-row md:items-center">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primaria text-2xl font-extrabold text-fundo" aria-hidden="true">
                  {vaga.empresa[0]}
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-bold">{vaga.cargo}</h2>
                  <p className="text-sm">{vaga.empresa}, {vaga.local}, {vaga.salario}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {vaga.skills.map((s) => (
                      <li key={s} className={chip(minhas.includes(s))}>
                        {minhas.includes(s) && "✓ "}{s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:w-36 md:text-center">
                  <p className="text-3xl font-extrabold text-primaria">{vaga.match}%</p>
                  <p className="text-xs">compatível</p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-fundo">
                    <div className="h-full bg-rosa transition-all duration-500" style={{ width: `${vaga.match}%` }} />
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {lista.length === 0 && <p className="py-10 text-center">Nenhuma vaga encontrada. Tente outro termo.</p>}
      </main>

      <footer className="bg-destaque px-6 py-8 text-center text-sm text-sobre-destaque">
        © 2026 Mandawork. Todos os direitos reservados.
      </footer>
    </div>
  );
}