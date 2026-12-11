import { useState } from "react";

import Button from "../../ui/Button";
import CreateGroupModal from "./CreateGroupModal";

const sections = [
  {
    id: "groups",
    title: "Os meus grupos",
    description: "Ainda não participa em grupos.",
    icon: "fas fa-users",
  },
  {
    id: "history",
    title: "Conversas e histórico",
    description: "Ainda não existem conversas de grupo.",
    icon: "fas fa-comments",
  },
  {
    id: "invites",
    title: "Convites recebidos",
    description: "Ainda não existem convites nesta lista.",
    icon: "fas fa-envelope-open-text",
  },
];

export default function GroupsPanel() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  function handleCreateGroup(groupName) {
    // Criação demonstrativa. A integração com o servidor será feita depois.
    setShowCreateModal(false);
  }

  return (
    <div className="mx-auto max-w-6xl">
      {/* Cabeçalho */}
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-text">
            Grupos privados
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Entre num grupo apenas depois de aceitar o convite.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setShowCreateModal(true)}
        >
          <i className="fas fa-plus mr-2" />
          Criar grupo
        </Button>
      </div>

      {/* Conteúdo */}
      <div className="space-y-8">
        {sections.map((section) => (
          <section
            key={section.id}
            className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
          >
            <div className="border-b border-gray-100 px-6 py-6 sm:px-8">
              <h2 className="text-base font-semibold text-text">
                {section.title}
              </h2>
            </div>

            <div className="flex min-h-52 flex-col items-center justify-center px-6 py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-background">
                <i className={`${section.icon} text-xl text-orange-primary`} />
              </div>

              <p className="mt-5 text-sm font-medium text-text">
                {section.description}
              </p>
            </div>
          </section>
        ))}
      </div>

      {/* Modal */}
      <CreateGroupModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateGroup}
      />
    </div>
  );
}
