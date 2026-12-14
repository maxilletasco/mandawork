"use client";

import { useState } from "react";
import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "../Navbar";

const fonte = Bricolage_Grotesque({ subsets: ["latin"] });

// Dados fictícios: depois virão da API
const labs = [
  { titulo: "PetAmigo", resumo: "Criando uma solução para donos de pets.", icone: "🐾", tema: "Apps mobile", instrutor: "Ana Souza", nota: 4.9, vagas: 8 },
  { titulo: "FeiraFácil", resumo: "Conectando feirantes e clientes do bairro.", icone: "🥕", tema: "Web", instrutor: "Bruno Lima", nota: 4.7, vagas: 5 },
  { titulo: "AgendaSaúde", resumo: "Marcação de consultas sem fila.", icone: "🩺", tema: "Web", instrutor: "Carla Dias", nota: 4.8, vagas: 0 },
  { titulo: "PetAmigo IA", resumo: "Um assistente que tira dúvidas sobre cuidados com pets.", icone: "🤖", tema: "IA", instrutor: "Ana Souza", nota: 4.8, vagas: 12 },
  { titulo: "RotaEscolar", resumo: "Acompanhamento do transporte dos alunos.", icone: "🚌", tema: "Apps mobile", instrutor: "Diego Alves", nota: 4.6, vagas: 3 },
  { titulo: "RecicleJá", resumo: "Painel de dados para a coleta seletiva.", icone: "♻️", tema: "Dados", instrutor: "Carla Dias", nota: 4.5, vagas: 10 },
];

const temas = [...new Set(labs.map((l) => l.tema))];

const instrutores = [
  { nome: "Ana Souza", area: "Mobile e IA", nota: 4.9, ministrados: 7, abertos: 2 },
  { nome: "Bruno Lima", area: "Desenvolvimento web", nota: 4.7, ministrados: 5, abertos: 1 },
  { nome: "Carla Dias", area: "Dados e produto", nota: 4.8, ministrados: 9, abertos: 1 },
  { nome: "Diego Alves", area: "Apps mobile", nota: 4.6, ministrados: 4, abertos: 1 },
];

const card = "rounded-2xl border-2 border-transparent bg-suave transition duration-300 hover:border-rosa hover:[transform:translateY(-6px)]";

export default function Laboratorios() {
  const [tema, setTema] = useState("");
  const visiveis = labs.filter((l) => !tema || l.tema === tema);

  return (
    <div className={`${fonte.className} flex min-h-screen flex-col bg-fundo text-texto`}>
      <Navbar />

      <main className="flex-1">
        <section className="bg-destaque text-sobre-destaque">
          <div className="entrada mx-auto max-w-6xl px-6 py-14">
            <h1 className="text-4xl font-extrabold md:text-5xl">Laboratórios</h1>
            <p className="mt-3 max-w-xl text-lg">Resolva problemas reais em equipe e monte seu portfólio.</p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-12">
          <h2 className="text-3xl font-bold">Temas populares</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {["", ...temas].map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tema === t}
                onClick={() => setTema(t)}
                className={`cursor-pointer rounded-full px-5 py-2 font-semibold ${tema === t ? "bg-destaque text-sobre-destaque" : "bg-suave hover:ring-2 hover:ring-rosa"}`}
              >
                {t || "Todos"}
              </button>
            ))}
          </div>

          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiveis.map((lab) => (
              <li key={lab.titulo} className="revelar">
                <article className={`${card} flex h-full flex-col overflow-hidden`}>
                  <div className="flex h-32 items-center justify-center bg-primaria/20 text-6xl" aria-hidden="true">
                    {lab.icone}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold">{lab.titulo} - {lab.resumo}</h3>
                    <p className="mt-2 text-sm">{lab.instrutor}</p>
                    <p className="text-sm font-bold">⭐ {lab.nota.toFixed(1)}</p>
                    <p className={`mt-auto pt-4 font-semibold ${lab.vagas ? "text-primaria" : "text-rosa"}`}>
                      {lab.vagas ? `${lab.vagas} vagas abertas` : "Turma lotada"}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="text-3xl font-bold">Instrutores populares</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {instrutores.map((p) => (
              <li key={p.nome} className="revelar">
                <div className={`${card} h-full p-6 text-center`}>
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primaria text-2xl font-bold text-fundo" aria-hidden="true">
                    {p.nome.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{p.nome}</h3>
                  <p className="text-sm">{p.area}</p>
                  <p className="mt-2 font-bold">⭐ {p.nota.toFixed(1)}</p>
                  <p className="mt-2 text-sm">{p.ministrados} labs ministrados</p>
                  <p className="text-sm font-semibold text-primaria">
                    {p.abertos} {p.abertos === 1 ? "lab aberto" : "labs abertos"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="bg-destaque px-6 py-8 text-center text-sm text-sobre-destaque">
        © 2026 Mandawork. Todos os direitos reservados.
      </footer>
    </div>
  );
}