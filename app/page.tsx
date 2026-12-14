import Image from "next/image";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "./Navbar";

const fonte = Bricolage_Grotesque({ subsets: ["latin"] });

// Conteúdo de exemplo: troque pelos módulos reais
const modulos = [
  { icone: "🌐", titulo: "Fundamentos da web", texto: "HTML, CSS, JavaScript e como o navegador conversa com o servidor." },
    { icone: "🤖", titulo: "IA aplicada ao desenvolvimento", texto: "Use assistentes de IA para escrever, revisar e testar código com senso crítico." },
  { icone: "🗄️", titulo: "Back-end com Node", texto: "Rotas, banco de dados e autenticação." },
  { icone: "🚀", titulo: "Projeto em produção", texto: "Testes, deploy e trabalho em equipe." },
];

const atalhos = [
  { href: "/cursos", icone: "🎯", titulo: "Cursos", texto: "Formações objetivas nas tecnologias que o mercado busca." },
  { href: "/trilhas", icone: "🧭", titulo: "Trilhas", texto: "Saiba o que estudar e qual é o próximo passo." },
  { href: "/laboratorios", icone: "🧪", titulo: "Laboratórios", texto: "Pratique com desafios parecidos com os de uma equipe real." },
];

const card = "h-full rounded-2xl border-2 border-transparent p-6 transition duration-300 hover:border-rosa hover:[transform:translateY(-6px)]";

export default function Home() {
  return (
    <div className={`${fonte.className} flex min-h-screen flex-col bg-fundo text-texto`}>
      <Navbar />

      <main className="flex-1">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
          <div className="entrada">
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Aprenda a programar construindo de verdade
            </h1>
            <p className="mt-5 max-w-md text-lg text-texto/80">
              Cursos abertos, trilhas guiadas e laboratórios práticos para você sair da teoria e montar seus próprios projetos.
            </p>
            <Link
              href="/cursos"
              className="mt-8 inline-block rounded-lg bg-destaque px-7 py-4 text-lg font-bold text-sobre-destaque ring-rosa hover:ring-4"
            >
              Iniciar curso
            </Link>
          </div>
          <Image
            src="/banner.svg"
            alt="Janela de um editor de código"
            width={560}
            height={420}
            priority
            className="flutuar h-auto w-full"
          />
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="text-3xl font-bold">Por onde começar</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {atalhos.map((item) => (
              <li key={item.href} className="revelar">
                <Link href={item.href} className={`${card} block bg-suave`}>
                  <span className="text-4xl" aria-hidden="true">{item.icone}</span>
                  <h3 className="mt-4 text-xl font-bold text-primaria">{item.titulo}</h3>
                  <p className="mt-2">{item.texto}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-suave">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="text-3xl font-bold">O que você vai aprender</h2>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {modulos.map((modulo, i) => (
                <li key={modulo.titulo} className="revelar">
                  <div className={`${card} bg-fundo`}>
                    <span className="text-4xl" aria-hidden="true">{modulo.icone}</span>
                    <h3 className="mt-4 text-xl font-bold">
                      <span className="text-rosa">{i + 1}.</span> {modulo.titulo}
                    </h3>
                    <p className="mt-2">{modulo.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="bg-destaque px-6 py-8 text-center text-sm text-sobre-destaque">
        © 2026 Mandawork. Todos os direitos reservados.
      </footer>
    </div>
  );
}