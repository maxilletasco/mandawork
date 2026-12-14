"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BotaoTema from "./BotaoTema";

const links = [
  { href: "/sobre", nome: "Sobre o Mandawork" },
  { href: "/cursos", nome: "Cursos" },
  { href: "/trilhas", nome: "Trilhas" },
  { href: "/laboratorios", nome: "Laboratórios" },
  { href: "/vagas", nome: "Vagas" },
  { href: "/parceiros", nome: "Parceiros" },
  { href: "/faq", nome: "FAQ" },
];

export default function Navbar() {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  const conta = (
    <>
      <Link href="/login" onClick={fechar} className="decoration-rosa decoration-2 hover:underline">
        Login
      </Link>
      <Link href="/inscrever-se" onClick={fechar} className="rounded-lg bg-primaria px-4 py-2 text-center text-fundo">
        Inscrever-se
      </Link>
    </>
  );

  return (
    <header className="border-b border-texto/10">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 py-3 sm:px-6">
        <Link href="/" onClick={fechar} className="flex items-center gap-2 text-xl font-extrabold text-primaria sm:text-2xl">
          <Image src="/logo.png" alt="" width={40} height={40} />
          Mandawork
        </Link>

        <ul className="hidden gap-5 text-sm font-medium xl:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="underline-offset-8 decoration-rosa decoration-2 hover:underline">
                {link.nome}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 text-sm font-semibold">
          <BotaoTema />
          <div className="hidden items-center gap-3 xl:flex">{conta}</div>
          <button
            type="button"
            onClick={() => setAberto(!aberto)}
            aria-expanded={aberto}
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="h-10 w-10 cursor-pointer rounded-lg border border-texto/20 text-xl xl:hidden"
          >
            {aberto ? "✕" : "☰"}
          </button>
        </div>

        {aberto && (
          <div className="entrada w-full pt-3 xl:hidden">
            <ul className="flex flex-col font-medium">
              {links.map((link) => (
                <li key={link.href} className="border-t border-texto/10">
                  <Link href={link.href} onClick={fechar} className="block py-3">
                    {link.nome}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-center gap-3 border-t border-texto/10 py-4 font-semibold">{conta}</div>
          </div>
        )}
      </nav>
    </header>
  );
}