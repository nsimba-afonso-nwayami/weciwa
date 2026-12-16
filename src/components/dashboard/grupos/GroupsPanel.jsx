import { useState } from "react";

import Button from "../../ui/Button";
import CreateGroupModal from "./CreateGroupModal";
import GroupConversation from "./GroupConversation";

const initialGroups = [
  {
    id: 1,
    name: "Inglês - Conversação",
    description: "Grupo para praticar inglês e partilhar conhecimentos.",
    members: 8,
    language: "Inglês",
    lastMessage: "Vamos praticar hoje?",
    time: "09:30",
  },
  {
    id: 2,
    name: "Aprender Francês",
    description: "Aprendizagem e exercícios de francês.",
    members: 5,
    language: "Francês",
    lastMessage: "Obrigado pela ajuda!",
    time: "Ontem",
  },
];

const initialInvites = [
  {
    id: 1,
    name: "Inglês avançado",
    description: "Conversação para alunos de nível avançado.",
    invitedBy: "Maria João",
    members: 12,
  },
  {
    id: 2,
    name: "Grupo de Espanhol",
    description: "Prática de vocabulário e conversação.",
    invitedBy: "Paulo Manuel",
    members: 6,
  },
];

export default function GroupsPanel() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [groups, setGroups] = useState(initialGroups);
  const [invites, setInvites] = useState(initialInvites);
  const [selectedGroup, setSelectedGroup] = useState(null);

  function handleCreateGroup(groupName) {
    const newGroup = {
      id: Date.now(),
      name: groupName,
      description: "Grupo privado criado por si.",
      members: 1,
      language: "Não definido",
      lastMessage: "O grupo foi criado.",
      time: "Agora",
    };

    setGroups((current) => [newGroup, ...current]);
    setShowCreateModal(false);
  }

  function handleAcceptInvite(invite) {
    const newGroup = {
      id: Date.now(),
      name: invite.name,
      description: invite.description,
      members: invite.members,
      language: "Não definido",
      lastMessage: "Entrou neste grupo.",
      time: "Agora",
    };

    setGroups((current) => [newGroup, ...current]);
    setInvites((current) =>
      current.filter((item) => item.id !== invite.id)
    );
  }

  function handleRejectInvite(inviteId) {
    setInvites((current) =>
      current.filter((item) => item.id !== inviteId)
    );
  }

  if (selectedGroup) {
    return (
      <GroupConversation
        group={selectedGroup}
        onBack={() => setSelectedGroup(null)}
      />
    );
  }

  return (
    <>
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-text">
              Grupos privados
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Crie grupos, convide contactos e partilhe experiências.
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

        <div className="space-y-8">
          {/* Os meus grupos */}
          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-6 py-5 sm:px-8">
              <div>
                <h2 className="text-base font-semibold text-text">
                  Os meus grupos
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Grupos de que faz parte.
                </p>
              </div>

              <span className="rounded-full bg-background px-3 py-1 text-xs font-medium text-orange-dark">
                {groups.length}
              </span>
            </div>

            {groups.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {groups.map((group) => (
                  <div
                    key={group.id}
                    className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-primary/10 text-orange-dark">
                        <i className="fas fa-users text-lg" />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-text">
                          {group.name}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          {group.members} participantes
                          <span className="mx-2">·</span>
                          {group.lastMessage}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {group.time}
                        </p>
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSelectedGroup(group)}
                    >
                      <i className="fas fa-comments mr-2" />
                      Abrir grupo
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex min-h-52 flex-col items-center justify-center px-6 py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-background text-orange-primary">
                  <i className="fas fa-users text-xl" />
                </div>

                <p className="mt-5 text-sm font-medium text-text">
                  Ainda não participa em grupos.
                </p>

                <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                  Crie um grupo privado ou aceite um convite para começar.
                </p>
              </div>
            )}
          </section>

          {/* Conversas e histórico */}
          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
              <h2 className="text-base font-semibold text-text">
                Conversas e histórico
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Aceda às conversas dos seus grupos.
              </p>
            </div>

            {groups.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {groups.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setSelectedGroup(group)}
                    className="flex w-full items-center gap-4 px-6 py-4 text-left transition hover:bg-background/60 sm:px-8"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-orange-dark">
                      <i className="fas fa-comment-dots" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-text">
                        {group.name}
                      </span>
                      <span className="mt-1 block truncate text-sm text-gray-500">
                        {group.lastMessage}
                      </span>
                    </span>

                    <i className="fas fa-chevron-right text-xs text-gray-400" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex min-h-40 flex-col items-center justify-center px-6 py-8 text-center">
                <i className="fas fa-comments text-2xl text-orange-primary" />
                <p className="mt-4 text-sm font-medium text-text">
                  Ainda não existem conversas de grupo.
                </p>
              </div>
            )}
          </section>

          {/* Convites recebidos */}
          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
              <h2 className="text-base font-semibold text-text">
                Convites recebidos
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Entre num grupo apenas depois de aceitar o convite.
              </p>
            </div>

            {invites.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {invites.map((invite) => (
                  <div
                    key={invite.id}
                    className="flex flex-col gap-4 px-6 py-5 sm:px-8"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-orange-dark">
                        <i className="fas fa-envelope-open-text" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-text">
                          {invite.name}
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-gray-500">
                          {invite.description}
                        </p>

                        <p className="mt-2 text-xs text-gray-400">
                          Convite enviado por {invite.invitedBy}
                          <span className="mx-2">·</span>
                          {invite.members} participantes
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleRejectInvite(invite.id)}
                      >
                        Recusar
                      </Button>

                      <Button
                        type="button"
                        onClick={() => handleAcceptInvite(invite)}
                      >
                        <i className="fas fa-check mr-2" />
                        Aceitar convite
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex min-h-40 flex-col items-center justify-center px-6 py-8 text-center">
                <i className="fas fa-envelope-open-text text-2xl text-orange-primary" />
                <p className="mt-4 text-sm font-medium text-text">
                  Não existem convites de grupo.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>

      <CreateGroupModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateGroup}
      />
    </>
  );
}
