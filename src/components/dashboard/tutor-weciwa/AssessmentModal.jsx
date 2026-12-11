
import { useState } from "react";

import Button from "../../ui/Button";
import Modal from "../../ui/Modal";

const answers = ["morning", "yesterday", "quickly"];

export default function AssessmentModal({
  isOpen,
  onClose,
  onBack,
  language,
  area,
}) {
  const [selectedAnswer, setSelectedAnswer] = useState("");

  function handleNext() {
    // A continuação será implementada quando forem definidas as restantes perguntas.
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Avaliação inicial"
      size="lg"
    >
      <div>
        {/* Identificação da avaliação */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-text">
              {language} · {area}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Avaliação inicial · 1 / 8
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange-primary/10 px-3 py-2 text-xs font-medium text-orange-dark">
            <i className="fas fa-lock text-[11px]" />
            Privado
          </span>
        </div>

        {/* Progresso */}
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between text-xs text-gray-500">
            <span>Progresso da avaliação</span>
            <span>1 de 8</span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full w-[12.5%] rounded-full bg-orange-primary" />
          </div>
        </div>

        {/* Pergunta */}
        <div className="mt-8 rounded-xl border border-gray-100 bg-background/60 p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-2 text-sm font-medium text-text">
            <i className="fas fa-language text-orange-dark" />
            Traduzir uma palavra ou texto
          </div>

          <p className="mb-4 text-sm text-gray-500">
            Escolha a melhor resposta.
          </p>

          <h3 className="text-lg font-semibold leading-relaxed text-text sm:text-xl">
            Complete: “Good ___!”
          </h3>
        </div>

        {/* Respostas */}
        <div className="mt-10">
          <h3 className="mb-5 text-sm font-semibold text-text">
            Selecione uma resposta
          </h3>

          <div className="space-y-3">
            {answers.map((answer) => (
              <button
                key={answer}
                type="button"
                onClick={() => setSelectedAnswer(answer)}
                className={`flex min-h-14 w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                  selectedAnswer === answer
                    ? "border-orange-primary bg-orange-primary/5 text-orange-dark"
                    : "border-gray-200 bg-white text-text hover:border-orange-primary/50"
                }`}
              >
                <span>{answer}</span>

                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    selectedAnswer === answer
                      ? "border-orange-primary bg-orange-primary text-white"
                      : "border-gray-300"
                  }`}
                >
                  {selectedAnswer === answer && (
                    <i className="fas fa-check text-[10px]" />
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Navegação */}
        <div className="mt-10 flex flex-col-reverse justify-between gap-4 border-t border-gray-100 pt-6 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
          >
            <i className="fas fa-arrow-left mr-2" />
            Voltar
          </Button>

          <Button
            type="button"
            disabled={!selectedAnswer}
            onClick={handleNext}
          >
            Seguinte
            <i className="fas fa-arrow-right ml-2" />
          </Button>
        </div>
      </div>
    </Modal>
  );
}
