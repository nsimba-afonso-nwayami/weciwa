import { useState } from "react";

import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Modal from "../../ui/Modal";

import languages from "../../../utils/languages";

const levelOptions = [
  { value: "iniciante", label: "Iniciante" },
  { value: "intermedio", label: "Intermédio" },
  { value: "avancado", label: "Avançado" },
  { value: "misto", label: "Misto" },
];

export default function CreateClassModal({
  isOpen,
  onClose,
  onCreate,
}) {
  const [name, setName] = useState("");
  const [language, setLanguage] = useState("en-GB");
  const [level, setLevel] = useState("iniciante");

  function handleClose() {
    setName("");
    setLanguage("en-GB");
    setLevel("iniciante");
    onClose();
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) return;

    const selectedLanguage = languages.find(
      (item) => item.value === language
    );

    const selectedLevel = levelOptions.find(
      (item) => item.value === level
    );

    onCreate?.({
      name: name.trim(),
      language,
      languageLabel: selectedLanguage?.label || language,
      level,
      levelLabel: selectedLevel?.label || level,
    });

    setName("");
    setLanguage("en-GB");
    setLevel("iniciante");
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Criar turma"
      size="md"
    >
      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          <Input
            label="Nome da turma"
            name="className"
            placeholder="Ex.: Inglês para iniciantes"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          <Select
            label="Idioma da turma"
            name="classLanguage"
            options={languages}
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            size="md"
          />

          <Select
            label="Nível"
            name="classLevel"
            options={levelOptions}
            value={level}
            onChange={(event) => setLevel(event.target.value)}
            size="md"
          />
        </div>

        <div className="mt-8 flex justify-end border-t border-gray-100 pt-5">
          <Button type="submit" disabled={!name.trim()}>
            <i className="fas fa-plus mr-2" />
            Criar turma
          </Button>
        </div>
      </form>
    </Modal>
  );
}
