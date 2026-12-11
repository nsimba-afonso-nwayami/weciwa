import { useState } from "react";

import Button from "../../ui/Button";

import CreateClassModal from "./CreateClassModal";

export default function TurmasPanel() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <>
      <div className="mx-auto max-w-7xl">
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

        <section className="mt-10">
          <div className="flex min-h-60 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-12 text-center shadow-sm">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
              <i className="fas fa-users text-xl" />
            </span>

            <h2 className="mt-5 text-base font-semibold text-text">
              Ainda não participa em turmas.
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              Crie uma turma para aprender e partilhar actividades com outros
              contactos.
            </p>
          </div>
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

          <div className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-10 text-center shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-background text-orange-dark">
              <i className="fas fa-envelope-open-text text-lg" />
            </span>

            <p className="mt-4 text-sm font-medium text-text">
              Não existem convites de turma.
            </p>
          </div>
        </section>
      </div>

      <CreateClassModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </>
  );
}