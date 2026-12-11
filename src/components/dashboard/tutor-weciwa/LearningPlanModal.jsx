import Button from "../../ui/Button";
import Select from "../../ui/Select";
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

const objectives = [
  { value: "Conversar no dia-a-dia", label: "Conversar no dia-a-dia" },
  { value: "Trabalho", label: "Trabalho" },
  { value: "Viagens", label: "Viagens" },
  { value: "Estudos", label: "Estudos" },
];

const durations = [
  { value: "10 minutos", label: "10 minutos" },
  { value: "15 minutos", label: "15 minutos" },
  { value: "20 minutos", label: "20 minutos" },
];

export default function LearningPlanModal({
  isOpen,
  onClose,
  language,
  setLanguage,
  area,
  setArea,
  objective,
  setObjective,
  duration,
  setDuration,
  onStart,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onStart();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Um plano ao seu ritmo"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <p className="-mt-2 text-sm text-gray-500">
          8 perguntas, ao seu ritmo.
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          <Select
            label="Idioma que quer aprender"
            name="assessmentLanguage"
            options={languages}
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            size="md"
          />

          <Select
            label="Área de aprendizagem"
            name="assessmentArea"
            options={learningAreas}
            value={area}
            onChange={(event) => setArea(event.target.value)}
            size="md"
          />

          <Select
            label="O seu objectivo"
            name="assessmentObjective"
            options={objectives}
            value={objective}
            onChange={(event) => setObjective(event.target.value)}
            size="md"
          />

          <Select
            label="Tempo por sessão"
            name="assessmentDuration"
            options={durations}
            value={duration}
            onChange={(event) => setDuration(event.target.value)}
            size="md"
          />
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-xl bg-background p-4">
          <i className="fas fa-info-circle mt-0.5 text-orange-dark" />

          <p className="text-sm leading-6 text-gray-600">
            Estimativa inicial de vocabulário e compreensão escrita. Não avalia
            ainda a fala nem a compreensão oral.
          </p>
        </div>

        <div className="flex justify-end border-t border-gray-100 pt-5">
          <Button type="submit">
            Começar avaliação
            <i className="fas fa-arrow-right ml-2" />
          </Button>
        </div>
      </form>
    </Modal>
  );
}
