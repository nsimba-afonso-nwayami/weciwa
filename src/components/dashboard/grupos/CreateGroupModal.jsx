import { useState } from "react";

import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Modal from "../../ui/Modal";

export default function CreateGroupModal({
  isOpen,
  onClose,
  onCreate,
}) {
  const [groupName, setGroupName] = useState("");

  function handleClose() {
    setGroupName("");
    onClose();
  }

  function handleSubmit(event) {
    event.preventDefault();

    const name = groupName.trim();

    if (!name) return;

    onCreate(name);
    setGroupName("");
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Criar grupo privado"
      size="md"
    >
      <form onSubmit={handleSubmit}>
        <div>
          <Input
            label="Nome do grupo"
            name="groupName"
            placeholder="Introduza o nome do grupo"
            value={groupName}
            onChange={(event) => setGroupName(event.target.value)}
          />

          <p className="mt-5 text-sm leading-7 text-gray-500">
            Depois de criar, poderá convidar os contactos que pretende
            adicionar ao grupo.
          </p>
        </div>

        <div className="mt-9 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
          >
            Cancelar
          </Button>

          <Button
            type="submit"
            disabled={!groupName.trim()}
          >
            <i className="fas fa-plus mr-2" />
            Criar grupo
          </Button>
        </div>
      </form>
    </Modal>
  );
}
