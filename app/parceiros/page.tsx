import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "../Navbar";

const fonte = Bricolage_Grotesque({ subsets: ["latin"] });

const beneficios = [
  { icone: "🔎", titulo: "Encontre talentos", texto: "Conheça estudantes pelo que eles constroem, antes mesmo de abrir uma vaga." },
  { icone: "🧪", titulo: "Proponha laboratórios", texto: "Leve um desafio real da sua empresa e acompanhe como as equipes o resolvem." },
  { icone: "📣", titulo: "Fortaleça sua marca", texto: "Mostre que a sua empresa investe na formação de quem está começando." },
  { icone: "📈", titulo: "Desenvolva seu time", texto: "Incentive colaboradores a estudar, ensinar e atuar como mentores." },
];

// Substitua pelos parceiros reais (só com autorização de cada empresa)
const parceiros = ["Sua empresa aqui", "Empresa parceira 2", "Empresa parceira 3", "Empresa parceira 4"];

const contato = "mailto:parcerias@mandawork.example?subject=Quero%20ser%20parceiro";
const botao = "inline-block rounded-lg px-7 py-4 text-lg font-bold ring-rosa transition hover:ring-4";

export default function Parceiros() {
  return (
    <div className={`${fonte.className} flex min-h-screen flex-col bg-fundo text-texto`}>
      <Navbar />

      <main className="flex-1">
        <section className="entrada mx-auto max-w-3xl px-6 py-16 text-center">
          <p className="flutuar text-7xl" aria-hidden="true">🤝</p>
          <h1 className="mt-6 text-4xl font-extrabold text-primaria md:text-5xl">Desafio Mandawork</h1>
          <p className="mt-6 text-lg leading-relaxed">
            O mercado precisa de profissionais de tecnologia preparados, e muitos estudantes ainda procuram a primeira oportunidade. O Mandawork existe para aproximar esses dois lados, e não fazemos isso sozinhos.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            Convidamos empresas de todos os tamanhos a ajudar a formar a próxima geração, compartilhando desafios reais e experiência de quem está no dia a dia da área.
          </p>
        </section>

        <section className="bg-suave">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="text-center text-3xl font-bold">Empresas, aceitem o desafio!</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {beneficios.map((b) => (
                <li key={b.titulo} className="revelar">
                  <div className="h-full rounded-2xl border-2 border-transparent bg-fundo p-6 transition duration-300 hover:border-rosa hover:[transform:translateY(-6px)]">
                    <span className="text-4xl" aria-hidden="true">{b.icone}</span>
                    <h3 className="mt-4 text-xl font-bold">{b.titulo}</h3>
                    <p className="mt-2">{b.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-center">
              <a href={contato} className={`${botao} bg-destaque text-sobre-destaque`}>
                Cadastrar minha empresa
              </a>
            </p>
          </div>
        </section>

        <section className="revelar mx-auto max-w-5xl px-6 py-16 text-center">
          <h2 className="text-3xl font-bold">Quem caminha com a gente</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {parceiros.map((p) => (
              <li key={p} className="flex h-24 items-center justify-center rounded-xl border-2 border-dashed border-texto/25 px-3 font-semibold">
                {p}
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