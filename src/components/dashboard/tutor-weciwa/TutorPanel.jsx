import { useState } from "react";

import Button from "../../ui/Button";

import ConversationModal from "./ConversationModal";
import LearningPlanModal from "./LearningPlanModal";
import AssessmentModal from "./AssessmentModal";
import TutorChatModal from "./TutorChatModal";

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

export default function TutorPanel() {
  const [showConversationModal, setShowConversationModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [showLearningModal, setShowLearningModal] = useState(false);
  const [showAssessmentModal, setShowAssessmentModal] = useState(false);

  const [language, setLanguage] = useState("en-GB");
  const [area, setArea] = useState("geral");

  const [objective, setObjective] = useState("Conversar no dia-a-dia");
  const [duration, setDuration] = useState("10 minutos");

  const [conversationSettings, setConversationSettings] = useState(null);

  const selectedLanguage =
    languages.find((item) => item.value === language)?.label || "Inglês";

  const selectedArea =
    learningAreas.find((item) => item.value === area)?.label || "Geral";

  function startConversation(settings) {
    setConversationSettings(settings);
    setShowConversationModal(false);
    setShowChatModal(true);
  }

  function startAssessment() {
    setShowLearningModal(false);
    setShowAssessmentModal(true);
  }

  function returnToPlan() {
    setShowAssessmentModal(false);
    setShowLearningModal(true);
  }

  return (
    <>
      <div className="mx-auto max-w-7xl">
        <div className="mb-9">
          <h1 className="text-xl font-semibold tracking-tight text-text">
            Um plano ao seu ritmo
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Escolha uma área e pratique o idioma ao seu ritmo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            onClick={() => setShowConversationModal(true)}
          >
            <i className="fas fa-comments mr-2" />
            Conversar com o Tutor WeCiwa
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => setShowLearningModal(true)}
          >
            <i className="fas fa-book-open mr-2" />
            Aprender outro idioma
          </Button>
        </div>

        <section className="mt-12">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-text">
              Os meus planos
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Acompanhe os seus planos e o progresso da aprendizagem.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
                    <i className="fas fa-language" />
                  </span>

                  <h3 className="text-base font-semibold text-text">
                    Inglês
                  </h3>
                </div>

                <p className="text-sm text-gray-500">
                  Praticar conversas
                </p>
              </div>

              <div className="w-full sm:max-w-56">
                <div className="mb-2 flex items-center justify-between text-xs text-gray-500">
                  <span>6 / 6 sessões praticadas</span>
                  <span className="font-medium text-orange-dark">100%</span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full w-full rounded-full bg-orange-primary" />
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={() => setShowLearningModal(true)}
              >
                Abrir plano
                <i className="fas fa-arrow-right ml-2" />
              </Button>
            </div>
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-gray-400">
          <i className="fas fa-lock mr-1" />
          A sua avaliação e o seu progresso são privados.
        </p>
      </div>

      <ConversationModal
        isOpen={showConversationModal}
        onClose={() => setShowConversationModal(false)}
        language={language}
        setLanguage={setLanguage}
        area={area}
        setArea={setArea}
        onStart={startConversation}
      />

      <TutorChatModal
        isOpen={showChatModal}
        onClose={() => setShowChatModal(false)}
        language={selectedLanguage}
        area={selectedArea}
        settings={conversationSettings}
      />

      <LearningPlanModal
        isOpen={showLearningModal}
        onClose={() => setShowLearningModal(false)}
        language={language}
        setLanguage={setLanguage}
        area={area}
        setArea={setArea}
        objective={objective}
        setObjective={setObjective}
        duration={duration}
        setDuration={setDuration}
        onStart={startAssessment}
      />

      <AssessmentModal
        isOpen={showAssessmentModal}
        onClose={() => setShowAssessmentModal(false)}
        language={selectedLanguage}
        area={selectedArea}
        onBack={returnToPlan}
      />
    </>
  );
}
