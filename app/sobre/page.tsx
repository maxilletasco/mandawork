import Image from "next/image";
import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "../Navbar";

const fonte = Bricolage_Grotesque({ subsets: ["latin"] });

const inspiracoes = [
  { icone: "📚", titulo: "A profundidade prática de cursos de formação.", texto: "Conteúdos densos, atualizados e focados no que realmente é usado no dia a dia do desenvolvimento." },
  { icone: "🗺️", titulo: "O direcionamento claro de trilhas de aprendizado", texto: "Trilhas visuais e organizadas para que o estudante saiba exatamente o que estudar e qual próximo passo dar." },
  { icone: "🎮", titulo: "A experiência envolvente de gameficação", texto: "Uma jornada leve, dinâmica e gamificada que transforma o hábito de estudar em algo constante e motivador." },
];

const pilares = [
  { icone: "🎯", titulo: "Cursos Direcionados", texto: "Formações objetivas e alinhadas às tecnologias mais buscadas pelo mercado." },
  { icone: "🧭", titulo: "Trilhas de Carreira", texto: "Caminhos guiados passo a passo para orientar a evolução técnica desde a base até a especialização." },
  { icone: "🤝", titulo: "Hard e Soft Skills", texto: "Desenvolvimento equilibrado que une excelência técnica à comunicação, colaboração e resolução de problemas." },
  { icone: "🧪", titulo: "Laboratórios Práticos", texto: "Ambientes de imersão com desafios reais, simulando a rotina, as ferramentas e as entregas de uma equipe de tecnologia." },
  { icone: "💬", titulo: "Comunidade e Rede de Apoio", texto: "Um ecossistema colaborativo para tirar dúvidas, compartilhar conquistas, fazer networking e crescer em conjunto." },
];

const card = "revelar rounded-2xl bg-suave p-6 border-2 border-transparent transition duration-300 hover:border-rosa hover:[transform:translateY(-6px)]";

export default function Sobre() {
  return (
    <div className={`${fonte.className} flex min-h-screen flex-col bg-fundo text-texto`}>
      <Navbar />

      <main className="flex-1">
        <Image
          src="/banner-sobre.svg"
          alt=""
          width={1200}
          height={400}
          priority
          className="aspect-[3/1] w-full object-cover"
        />

        <section className="entrada mx-auto max-w-3xl px-6 py-16 text-center">
          <h1 className="text-4xl font-extrabold leading-tight text-primaria md:text-5xl">
            Conectando o potencial universitário às demandas reais do mercado de tecnologia.
          </h1>
          <p className="mt-6 text-lg leading-relaxed">
            O Mandawork nasceu dentro da sala de aula, na disciplina de Processo Criativo, ministrada pela Profa. Dra. Iris Pimenta, no curso de Bacharelado em Tecnologia da Informação (BTI). Idealizado e desenvolvido por estudantes da própria área, o projeto surgiu a partir de uma vivência real: o desafio de fazer a transição entre a teoria da universidade e as exigências práticas das primeiras oportunidades no setor de tecnologia.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="text-3xl font-bold">Nossa Inspiração</h2>
          <p className="mt-3 max-w-2xl text-lg">
            Acreditamos que aprender tecnologia não precisa ser um processo solitário ou engessado. Para construir a metodologia do Mandawork, reunimos o que há de mais eficiente em três grandes referências globais:
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {inspiracoes.map((item) => (
              <li key={item.titulo} className={card}>
                <span className="text-4xl" aria-hidden="true">{item.icone}</span>
                <h3 className="mt-4 text-xl font-bold">{item.titulo}</h3>
                <p className="mt-2">{item.texto}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-destaque text-sobre-destaque">
          <div className="revelar mx-auto max-w-3xl px-6 py-16 text-center">
            <h2 className="text-3xl font-bold">Nosso Objetivo</h2>
            <p className="mt-4 text-2xl leading-relaxed">
              Queremos encurtar a distância entre os estudantes de tecnologia e o mercado de trabalho, criando uma ponte sólida entre as expectativas das empresas e a capacitação dos futuros profissionais.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-bold">Como Fazemos Isso (Nossos Pilares)</h2>
          <p className="mt-3 text-lg">Para preparar o estudante de forma completa, estruturamos a plataforma em cinco frentes essenciais:</p>
          <ul className="mt-8 grid gap-6 md:grid-cols-6">
            {pilares.map((item, i) => (
              <li key={item.titulo} className={`${card} ${i < 3 ? "md:col-span-2" : "md:col-span-3"}`}>
                <span className="text-4xl" aria-hidden="true">{item.icone}</span>
                <h3 className="mt-4 text-xl font-bold">{item.titulo}</h3>
                <p className="mt-2">{item.texto}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="revelar mx-auto max-w-3xl px-6 pb-20 text-center">
          <h2 className="text-3xl font-bold text-primaria">Feito por estudantes, para estudantes</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Mais do que uma plataforma de ensino, o Mandawork é uma iniciativa construída por quem entende na pele as dúvidas de quem está começando na área de TI — e trabalha todos os dias para transformar essa jornada em uma experiência mais clara, acessível e conectada com o futuro profissional.
          </p>
        </section>
      </main>

      <footer className="bg-destaque px-6 py-8 text-center text-sm text-sobre-destaque">
        © 2026 Mandawork. Todos os direitos reservados.
      </footer>
    </div>
  );
}