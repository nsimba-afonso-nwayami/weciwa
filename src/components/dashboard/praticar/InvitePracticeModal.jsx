import { useEffect, useState } from "react";

import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Modal from "../../ui/Modal";

import languages from "../../../utils/languages";

const validityOptions = [
  { value: "1", label: "1 dia" },
  { value: "3", label: "3 dias" },
  { value: "7", label: "7 dias" },
];

export default function InvitePracticeModal({
  isOpen,
  onClose,
  onInvite,
}) {
  const [contact, setContact] = useState("");
  const [language, setLanguage] = useState("en-GB");
  const [validity, setValidity] = useState("1");

  useEffect(() => {
    if (!isOpen) {
      setContact("");
      setLanguage("en-GB");
      setValidity("1");
    }
  }, [isOpen]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!contact.trim()) return;

    onInvite?.({
      contact,
      language,
      validity,
    });
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Convidar para prática"
      size="md"
    >
      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          <Input
            label="Contacto"
            name="contact"
            type="text"
            placeholder="Nome do contacto"
            value={contact}
            onChange={(event) => setContact(event.target.value)}
          />

          <Select
            label="Idioma de prática"
            name="language"
            options={languages}
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            size="md"
          />

          <Select
            label="Válido por"
            name="validity"
            options={validityOptions}
            value={validity}
            onChange={(event) => setValidity(event.target.value)}
            size="md"
          />
        </div>

        <div className="mt-8 flex justify-end border-t border-gray-100 pt-5">
          <Button type="submit" disabled={!contact.trim()}>
            <i className="fas fa-paper-plane mr-2" />
            Enviar convite
          </Button>
        </div>
      </form>
    </Modal>
  );
}