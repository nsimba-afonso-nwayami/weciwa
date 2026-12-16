import { useState } from "react";

import Button from "../../ui/Button";

import CreateClassModal from "./CreateClassModal";
import ClassConversation from "./ClassConversation";

const initialClasses = [
  {
    id: 1,
    name: "Inglês para iniciantes",
    language: "Inglês",
    level: "Iniciante",
    initials: "IM",
    role: "Administrador",
    participants: [
      { name: "Eu", initials: "EU", role: "Administrador", online: true },
      { name: "Ana Sofia", initials: "AS", online: true },
      { name: "Carlos Manuel", initials: "CM", online: false },
      { name: "Pedro António", initials: "PA", online: true },
    ],
  },
  {
    id: 2,
    name: "Conversação em Inglês",
    language: "Inglês",
    level: "Intermédio",
    initials: "CI",
    role: "Membro",
    participants: [
      { name: "Eu", initials: "EU", online: true },
      { name: "Maria José", initials: "MJ", online: true },
      { name: "João Pedro", initials: "JP", online: false },
    ],
  },
];

const initialInvitations = [
  {
    id: 1,
    name: "Francês para iniciantes",
    language: "Francês",
    level: "Iniciante",
    inviter: "Marta Fernandes",
    initials: "FF",
    participants: 8,
  },
  {
    id: 2,
    name: "Inglês avançado",
    language: "Inglês",
    level: "Avançado",
    inviter: "António Miguel",
    initials: "IA",
    participants: 12,
  },
];

export default function TurmasPanel() {
  const [classes, setClasses] = useState(initialClasses);
  const [invitations, setInvitations] = useState(initialInvitations);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);

  function handleCreateClass(data) {
    const newClass = {
      id: Date.now(),
      name: data.name,
      language: data.languageLabel,
      level: data.levelLabel,
      initials: data.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join(""),
      role: "Administrador",
      participants: [
        {
          name: "Eu",
          initials: "EU",
          role: "Administrador",
          online: true,
        },
      ],
    };

    setClasses((current) => [newClass, ...current]);
    setShowCreateModal(false);
  }

  function handleInvitation(invitation, accepted) {
    if (accepted) {
      const newClass = {
        id: Date.now(),
        name: invitation.name,
        language: invitation.language,
        level: invitation.level,
        initials: invitation.initials,
        role: "Membro",
        participants: [
          { name: "Eu", initials: "EU", online: true },
          {
            name: invitation.inviter,
            initials: invitation.inviter
              .split(" ")
              .map((word) => word[0])
              .join("")
              .slice(0, 2)
              .toUpperCase(),
            online: true,
          },
        ],
      };

      setClasses((current) => [newClass, ...current]);
    }

    setInvitations((current) =>
      current.filter((item) => item.id !== invitation.id)
    );
  }

  if (selectedClass) {
    return (
      <ClassConversation
        classData={selectedClass}
        onBack={() => setSelectedClass(null)}
      />
    );
  }

  return (
    <>
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-text">
              As minhas turmas
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Aprender e partilhar actividades na WeCiwa.
            </p>
          </div>

          <Button
            type="button"
            onClick={() => setShowCreateModal(true)}
          >
            <i className="fas fa-plus mr-2" />
            Criar turma
          </Button>
        </div>

        <section className="mt-8">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-text">
                As minhas turmas
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Turmas em que participa actualmente.
              </p>
            </div>

            <span className="rounded-full bg-orange-primary/10 px-3 py-1 text-xs font-semibold text-orange-dark">
              {classes.length} {classes.length === 1 ? "turma" : "turmas"}
            </span>
          </div>

          {classes.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {classes.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-primary/10 font-semibold text-orange-dark">
                      {item.initials}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-text">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.language} · {item.level}
                      </p>
                    </div>

                    <span className="rounded-full bg-background px-2.5 py-1 text-[11px] font-medium text-orange-dark">
                      {item.role}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <i className="fas fa-users" />
                      {item.participants.length} participantes
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedClass(item)}
                      className="cursor-pointer text-sm font-semibold text-orange-dark transition-colors hover:text-orange-primary"
                    >
                      Abrir turma
                      <i className="fas fa-arrow-right ml-2 text-xs" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-52 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
                <i className="fas fa-users text-xl" />
              </span>

              <h3 className="mt-5 font-semibold text-text">
                Ainda não participa em turmas.
              </h3>

              <p className="mt-2 max-w-sm text-sm text-gray-500">
                Crie uma turma ou aceite um convite para começar a aprender
                com outros contactos.
              </p>
            </div>
          )}
        </section>

        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-text">
              Convites de turma
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Consulte os convites que recebeu para participar em turmas.
            </p>
          </div>

          {invitations.length > 0 ? (
            <div className="space-y-3">
              {invitations.map((invitation) => (
                <div
                  key={invitation.id}
                  className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-background font-semibold text-orange-dark">
                      {invitation.initials}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-text">
                        {invitation.name}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Convite de {invitation.inviter}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {invitation.language} · {invitation.level} ·{" "}
                        {invitation.participants} participantes
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleInvitation(invitation, false)}
                      className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100"
                    >
                      Recusar
                    </button>

                    <Button
                      type="button"
                      onClick={() => handleInvitation(invitation, true)}
                    >
                      Aceitar convite
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-40 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-8 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-background text-orange-dark">
                <i className="fas fa-envelope-open-text text-lg" />
              </span>

              <p className="mt-4 text-sm font-medium text-text">
                Não existem convites de turma.
              </p>
            </div>
          )}
        </section>
      </div>

      <CreateClassModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateClass}
      />
    </>
  );
}
