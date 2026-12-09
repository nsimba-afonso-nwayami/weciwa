import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const secoes = [
  { id: "aceitacao", titulo: "1. Aceitação dos termos" },
  { id: "plataforma", titulo: "2. Sobre a plataforma" },
  { id: "conta", titulo: "3. Registo e conta" },
  { id: "responsabilidades", titulo: "4. Responsabilidades do utilizador" },
  { id: "utilizacao", titulo: "5. Utilização permitida" },
  { id: "conteudos", titulo: "6. Dados e conteúdos" },
  { id: "disponibilidade", titulo: "7. Disponibilidade dos serviços" },
  { id: "propriedade", titulo: "8. Propriedade intelectual" },
  { id: "terceiros", titulo: "9. Serviços de terceiros" },
  { id: "suspensao", titulo: "10. Suspensão e encerramento" },
  { id: "responsabilidade", titulo: "11. Limitação de responsabilidade" },
  { id: "alteracoes", titulo: "12. Alterações aos termos" },
  { id: "legislacao", titulo: "13. Legislação aplicável" },
  { id: "contactos", titulo: "14. Contactos" },
];

export default function Termos() {
  return (
    <>
      <title>Termos de Utilização | WECIWA</title>

      {/* Cabeçalho */}
      <section className="bg-orange-dark py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
          >
            <i className="fas fa-arrow-left text-xs" />
            Voltar ao login
          </Link>

          <div className="mt-8 max-w-3xl">
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Termos de Utilização
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
              Conheça as condições que regulam o acesso e a utilização
              do WECIWA. Ao utilizar a plataforma, concorda com os
              termos e condições aqui apresentados.
            </p>

            <p className="mt-6 text-xs text-white/70">
              Última atualização: 03 de dezembro de 2026
            </p>
          </div>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[280px_1fr] lg:gap-16 lg:px-8">

          {/* Índice */}
          <aside className="h-fit lg:sticky lg:top-8">
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="mb-5 text-base font-semibold text-text">
                Nesta página
              </h2>

              <nav className="space-y-3">
                {secoes.map((secao) => (
                  <HashLink
                    key={secao.id}
                    smooth
                    to={`#${secao.id}`}
                    className="block text-sm leading-6 text-gray-500 transition-colors duration-300 hover:text-orange-dark"
                  >
                    {secao.titulo}
                  </HashLink>
                ))}
              </nav>
            </div>
          </aside>

          {/* Termos */}
          <article className="min-w-0 rounded-lg border border-gray-200 bg-white p-6 sm:p-10">

            {/* 1. Aceitação */}
            <section id="aceitacao" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                1. Aceitação dos termos
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Os presentes Termos de Utilização estabelecem as condições
                aplicáveis ao acesso e à utilização da plataforma WECIWA.
                Ao criar uma conta, aceder ou utilizar os serviços,
                o utilizador declara que leu, compreendeu e aceita
                as condições aqui estabelecidas.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Caso não concorde com alguma destas condições, deverá
                abster-se de utilizar a plataforma.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 2. Plataforma */}
            <section id="plataforma" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                2. Sobre a plataforma
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                O WECIWA é uma plataforma digital concebida para facilitar
                a comunicação entre pessoas que falam diferentes línguas,
                disponibilizando funcionalidades de tradução em tempo real
                e ferramentas de apoio à comunicação multilingue.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                As funcionalidades disponibilizadas poderão variar
                de acordo com o plano contratado, o tipo de conta
                e as configurações da plataforma.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 3. Registo */}
            <section id="conta" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                3. Registo e conta
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Para utilizar determinadas funcionalidades do WECIWA,
                poderá ser necessário criar uma conta e fornecer
                informações solicitadas durante o processo de registo.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Ao criar uma conta, o utilizador compromete-se a:
              </p>

              <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-gray-500">
                <li>Fornecer informações verdadeiras, completas e atualizadas.</li>
                <li>Manter os dados da sua conta atualizados.</li>
                <li>Proteger as suas credenciais de acesso.</li>
                <li>Não permitir a utilização indevida da sua conta por terceiros.</li>
                <li>Comunicar situações de acesso não autorizado de que tenha conhecimento.</li>
              </ul>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 4. Responsabilidades */}
            <section id="responsabilidades" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                4. Responsabilidades do utilizador
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                O utilizador é responsável pelas atividades realizadas
                através da sua conta e pela utilização adequada dos
                recursos disponibilizados pela plataforma.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Compete igualmente ao utilizador garantir que os dados,
                textos, áudios e demais informações introduzidos ou
                transmitidos através da plataforma podem ser legitimamente
                utilizados e partilhados.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 5. Utilização permitida */}
            <section id="utilizacao" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                5. Utilização permitida
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                A utilização do WECIWA deve respeitar a legislação
                aplicável, os presentes termos e os direitos de outros
                utilizadores.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Não é permitido utilizar a plataforma para:
              </p>

              <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-gray-500">
                <li>Realizar atividades ilícitas ou fraudulentas.</li>
                <li>Obter acesso não autorizado a contas ou informações.</li>
                <li>Comprometer a segurança ou o funcionamento da plataforma.</li>
                <li>Distribuir conteúdos maliciosos ou prejudiciais.</li>
                <li>Violar direitos de propriedade intelectual de terceiros.</li>
                <li>Utilizar os serviços de forma abusiva ou prejudicial a outros utilizadores.</li>
                <li>Utilizar as funcionalidades de tradução para facilitar atividades ilícitas.</li>
              </ul>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 6. Dados e conteúdos */}
            <section id="conteudos" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                6. Dados e conteúdos
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Os conteúdos introduzidos ou transmitidos pelos utilizadores,
                incluindo textos, mensagens, gravações de áudio e outros
                materiais, permanecem sujeitos aos direitos e
                responsabilidades dos respetivos titulares.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                O utilizador é responsável por garantir que possui
                autorização para introduzir, armazenar ou partilhar
                esses conteúdos através da plataforma.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                A utilização e o tratamento de dados pessoais no âmbito
                dos serviços são igualmente regulados pela nossa
                <Link
                  to="/privacidade"
                  className="mx-1 font-semibold text-orange-dark transition-colors hover:text-orange-primary"
                >
                  Política de Privacidade
                </Link>.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 7. Disponibilidade */}
            <section id="disponibilidade" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                7. Disponibilidade dos serviços
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                O WECIWA procura assegurar o funcionamento adequado
                e contínuo da plataforma. No entanto, poderão ocorrer
                interrupções temporárias por motivos de manutenção,
                atualização, falhas técnicas ou circunstâncias fora
                do controlo da equipa responsável.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                A qualidade e a disponibilidade das traduções em tempo
                real poderão depender de fatores como a ligação à Internet,
                a qualidade do áudio, os dispositivos utilizados e
                os serviços tecnológicos integrados na plataforma.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Sempre que possível, serão adotadas medidas para reduzir
                os impactos dessas interrupções e restabelecer
                o funcionamento dos serviços.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 8. Propriedade intelectual */}
            <section id="propriedade" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                8. Propriedade intelectual
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                A identidade visual, os elementos gráficos, o design,
                a estrutura, o software e os demais componentes
                disponibilizados pelo WECIWA estão protegidos
                pelos direitos de propriedade intelectual aplicáveis.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Salvo autorização expressa ou disposição legal em
                contrário, não é permitido copiar, modificar, distribuir,
                reproduzir ou explorar comercialmente esses elementos.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 9. Serviços de terceiros */}
            <section id="terceiros" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                9. Serviços de terceiros
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                A plataforma poderá integrar ou utilizar serviços,
                ferramentas e tecnologias disponibilizados por terceiros
                para apoiar o seu funcionamento, incluindo serviços
                de tradução automática, reconhecimento de voz,
                processamento de áudio e infraestrutura tecnológica.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                A utilização desses serviços poderá estar sujeita
                a condições próprias dos respetivos fornecedores.
                O utilizador deverá respeitar os termos e políticas
                aplicáveis a esses serviços.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 10. Suspensão */}
            <section id="suspensao" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                10. Suspensão e encerramento da conta
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                O acesso à plataforma poderá ser suspenso ou encerrado
                quando forem identificadas situações de utilização
                indevida, violação destes termos, riscos de segurança
                ou outras circunstâncias que justifiquem essa medida.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Sempre que aplicável e possível, o utilizador poderá
                ser informado sobre os motivos da suspensão ou
                encerramento e sobre os procedimentos disponíveis.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                O utilizador poderá igualmente solicitar o encerramento
                da sua conta através dos canais de contacto
                disponibilizados pelo WECIWA, observadas as condições
                aplicáveis à conservação de dados.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 11. Limitação de responsabilidade */}
            <section id="responsabilidade" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                11. Limitação de responsabilidade
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                O WECIWA disponibiliza ferramentas de tradução e apoio
                à comunicação entre pessoas que falam diferentes línguas.
                As traduções geradas automaticamente podem conter
                imprecisões, omissões ou interpretações incorretas.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                O utilizador deverá avaliar a adequação das traduções
                antes de as utilizar em situações que exijam precisão
                especial, nomeadamente contextos médicos, jurídicos,
                financeiros ou outros de elevada importância.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Na medida permitida pela legislação aplicável,
                a entidade responsável não poderá ser responsabilizada
                por danos decorrentes da utilização indevida da
                plataforma, de informações incorretas fornecidas
                pelos utilizadores ou de situações externas fora
                do seu controlo.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Esta disposição não exclui responsabilidades que,
                nos termos da lei, não possam ser afastadas ou limitadas.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 12. Alterações */}
            <section id="alteracoes" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                12. Alterações aos termos
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Os presentes Termos de Utilização poderão ser atualizados
                sempre que necessário, nomeadamente em consequência
                de alterações nos serviços, nas funcionalidades
                ou na legislação aplicável.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                A versão atualizada será disponibilizada nesta página,
                acompanhada da respetiva data de atualização.
                A continuidade da utilização da plataforma após
                a entrada em vigor das alterações representa
                a aceitação dos novos termos, quando legalmente aplicável.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 13. Legislação */}
            <section id="legislacao" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                13. Legislação aplicável
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Os presentes Termos de Utilização são interpretados
                de acordo com a legislação aplicável na República
                de Angola, sem prejuízo de outras normas legais
                que possam ser aplicáveis em função da natureza
                dos serviços e das partes envolvidas.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Quaisquer questões ou conflitos relacionados com
                a utilização da plataforma deverão ser tratados
                nos termos da legislação aplicável.
              </p>
            </section>

            <div className="my-9 border-t border-gray-100" />

            {/* 14. Contactos */}
            <section id="contactos" className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-text">
                14. Contactos
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                Para questões relacionadas com estes Termos de Utilização,
                esclarecimentos sobre os serviços ou pedidos de assistência,
                poderá entrar em contacto com a equipa do WECIWA através
                dos canais disponibilizados na plataforma.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {/* Contacto por e-mail */}
                <div className="rounded-lg bg-background p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
                    <i className="fas fa-envelope" />
                  </div>

                  <h3 className="mt-4 font-semibold text-text">
                    Contacto por e-mail
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-gray-500">
                    Para dúvidas, informações e questões relacionadas
                    com os termos de utilização da plataforma.
                  </p>
                </div>

                {/* Apoio ao utilizador */}
                <div className="rounded-lg bg-background p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
                    <i className="fas fa-headset" />
                  </div>

                  <h3 className="mt-4 font-semibold text-text">
                    Apoio ao utilizador
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-gray-500">
                    Para esclarecimentos e assistência relacionados
                    com a utilização do WECIWA.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-gray-200 p-5">
                <p className="text-sm leading-7 text-gray-500">
                  Para mais informações ou para entrar em contacto
                  com a nossa equipa, utilize os canais de apoio
                  disponibilizados na plataforma.
                </p>
              </div>
            </section>

            {/* Regresso ao início */}
            <div className="mt-12 border-t border-gray-100 pt-8">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-orange-dark transition-colors hover:text-orange-primary"
              >
                <i className="fas fa-arrow-up text-xs" />
                Voltar ao início
              </Link>
            </div>

          </article>
        </div>
      </section>
    </>
  );
}
