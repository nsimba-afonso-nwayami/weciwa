import { useState } from "react";

import Button from "../../ui/Button";
import Select from "../../ui/Select";
import Textarea from "../../ui/Textarea";
import Modal from "../../ui/Modal";

import languages from "../../../utils/languages";

const learningAreas = [
  { value: "geral", label: "Geral" },
  { value: "administracao", label: "Administração" },
  { value: "agricultura", label: "Agricultura" },
  { value: "comercio", label: "Comércio" },
  { value: "educacao", label: "Educação" },
  { value: "hotelaria", label: "Hotelaria e turismo" },
  { value: "informatica", label: "Informática" },
  { value: "medicina", label: "Medicina e saúde" },
  { value: "quotidiano", label: "Particular e vida quotidiana" },
  { value: "transportes", label: "Transportes e logística" },
  { value: "trabalho", label: "Trabalho" },
  { value: "construcao", label: "Construção civil" },
];

const conversationFeatures = [
  {
    id: "ai",
    label: "Conversar com IA",
    description: "Enviar mensagens ao Google Gemini",
  },
  {
    id: "recognition",
    label: "Reconhecer a voz",
    description: "Enviar áudio ao Deepgram",
  },
  {
    id: "speech",
    label: "Ouvir as respostas",
    description: "Leitura automática em voz alta",
  },
];

export default function ConversationModal({
  isOpen,
  onClose,
  language,
  setLanguage,
  area,
  setArea,
  onStart,
}) {
  const [features, setFeatures] = useState({
    ai: true,
    recognition: true,
    speech: true,
  });

  function toggleFeature(feature) {
    setFeatures((current) => ({
      ...current,
      [feature]: !current[feature],
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    onStart({
      features,
    });
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Vamos conversar?"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Select
            label="Idioma que quer aprender"
            name="conversationLanguage"
            options={languages}
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            size="md"
          />

          <Select
            label="Área de aprendizagem"
            name="conversationArea"
            options={learningAreas}
            value={area}
            onChange={(event) => setArea(event.target.value)}
            size="md"
          />
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-text">
            Conversa e voz
          </h3>

          <div className="divide-y divide-gray-100 rounded-xl border border-gray-100 px-4">
            {conversationFeatures.map((feature) => (
              <label
                key={feature.id}
                className="flex cursor-pointer items-center justify-between gap-4 py-3.5"
              >
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-text">
                    {feature.label}
                  </span>

                  <span className="mt-1 block text-xs leading-5 text-gray-500">
                    {feature.description}
                  </span>
                </span>

                <input
                  type="checkbox"
                  checked={features[feature.id]}
                  onChange={() => toggleFeature(feature.id)}
                  className="h-4 w-4 shrink-0 cursor-pointer accent-orange-primary"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-orange-primary/15 bg-orange-primary/5 p-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
              <i className="fas fa-shield-alt text-sm" />
            </span>

            <div>
              <h3 className="text-sm font-semibold text-text">
                Privacidade das mensagens
              </h3>

              <p className="mt-1 text-xs leading-5 text-gray-600">
                As mensagens são enviadas ao Google Gemini. No nível gratuito,
                podem ser usadas para melhorar os produtos da Google. Os seus
                apontamentos não são enviados.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-gray-100 pt-5">
          <Button type="submit">
            Iniciar conversa
            <i className="fas fa-arrow-right ml-2" />
          </Button>
        </div>
      </form>
    </Modal>
  );
}
