import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "../Navbar";

const fonte = Bricolage_Grotesque({ subsets: ["latin"] });

// Revise as respostas conforme as regras reais do projeto
const secoes = [
  {
    titulo: "Sobre o Mandawork",
    perguntas: [
      ["O que é o Mandawork?", "Uma plataforma feita por estudantes para aproximar quem estuda tecnologia do mercado de trabalho, com cursos, trilhas, laboratórios e vagas."],
      ["Quem criou o projeto?", "Alunos do Bacharelado em Tecnologia da Informação, na disciplina de Processo Criativo, ministrada pela Profa. Dra. Iris Pimenta."],
      ["Preciso pagar para usar?", "A proposta é oferecer acesso gratuito aos estudantes."],
    ],
  },
  {
    titulo: "Estudos",
    perguntas: [
      ["Preciso saber programar para começar?", "Não. Comece pelos cursos de nível Iniciante e siga uma trilha no seu ritmo."],
      ["Qual a diferença entre curso e trilha?", "O curso ensina um assunto específico. A trilha mostra a ordem das etapas para seguir uma carreira."],
      ["Como funcionam os laboratórios?", "Você participa de um projeto em equipe, com um instrutor, para resolver um problema real."],
    ],
  },
  {
    titulo: "Vagas e parcerias",
    perguntas: [
      ["Como a compatibilidade com a vaga é calculada?", "É a porcentagem das skills pedidas pela vaga que você já tem."],
      ["O Mandawork garante uma vaga?", "Não. A plataforma ajuda na sua preparação e mostra oportunidades, mas a seleção é feita por cada empresa."],
      ["Como minha empresa pode participar?", "Acesse a página de Parceiros e use o botão de cadastro."],
    ],
  },
];

export default function Faq() {
  return (
    <div className={`${fonte.className} flex min-h-screen flex-col bg-fundo text-texto`}>
      <Navbar />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        <h1 className="entrada text-4xl font-extrabold text-primaria md:text-5xl">Perguntas frequentes</h1>

        {secoes.map((secao) => (
          <section key={secao.titulo} className="revelar mt-10">
            <h2 className="text-2xl font-bold">{secao.titulo}</h2>
            <div className="mt-4 space-y-3">
              {secao.perguntas.map(([pergunta, resposta]) => (
                <details key={pergunta} className="group rounded-xl border-2 border-transparent bg-suave transition hover:border-rosa">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-semibold">
                    {pergunta}
                    <span className="text-2xl text-rosa transition group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="entrada px-4 pb-4 leading-relaxed">{resposta}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="bg-destaque px-6 py-8 text-center text-sm text-sobre-destaque">
        © 2026 Mandawork. Todos os direitos reservados.
      </footer>
    </div>
  );
}