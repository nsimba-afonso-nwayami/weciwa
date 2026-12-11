import { useState } from "react";

import Button from "../../ui/Button";

import InvitePracticeModal from "./InvitePracticeModal";

const tabs = [
  { value: "recebidos", label: "Convites recebidos" },
  { value: "enviados", label: "Convites enviados" },
  { value: "historico", label: "Histórico" },
];

export default function PracticePanel() {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [activeTab, setActiveTab] = useState("recebidos");

  return (
    <>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-text">
              Praticar com um contacto
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              A conversa começa depois de ambos aceitarem.
            </p>
          </div>

          <Button
            type="button"
            onClick={() => setShowInviteModal(true)}
          >
            <i className="fas fa-user-plus mr-2" />
            Convidar para prática
          </Button>
        </div>

        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-text">
              Prática activa
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Acompanhe as suas conversas de prática em curso.
            </p>
          </div>

          <div className="flex min-h-52 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-10 text-center shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
              <i className="fas fa-comments text-lg" />
            </span>

            <p className="mt-4 text-sm font-medium text-text">
              Não existem práticas nesta lista.
            </p>
            <p className="mt-1 max-w-sm text-xs leading-5 text-gray-500">
              Convide um contacto para começar a praticar um idioma em conjunto.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-text">
              Convites
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Consulte os convites de prática e o seu histórico.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex gap-6 overflow-x-auto border-b border-gray-100 px-5 sm:px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveTab(tab.value)}
                  className={`relative shrink-0 cursor-pointer py-4 text-sm font-medium transition-colors ${
                    activeTab === tab.value
                      ? "text-orange-dark"
                      : "text-gray-500 hover:text-text"
                  }`}
                >
                  {tab.label}

                  {activeTab === tab.value && (
                    <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-orange-primary" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex min-h-48 flex-col items-center justify-center px-5 py-10 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-background text-orange-dark">
                <i className="fas fa-inbox text-lg" />
              </span>

              <p className="mt-4 text-sm font-medium text-text">
                Não existem práticas nesta lista.
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Quando existirem convites, serão apresentados aqui.
              </p>
            </div>
          </div>
        </section>
      </div>

      <InvitePracticeModal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
      />
    </>
  );
}
