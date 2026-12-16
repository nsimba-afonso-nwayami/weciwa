import { useState } from "react";

import Button from "../../ui/Button";

import InvitePracticeModal from "./InvitePracticeModal";
import PracticeConversation from "./PracticeConversation";

import languages from "../../../utils/languages";

const initialActivePractices = [
  {
    id: 1,
    name: "Ana Sofia",
    initials: "AS",
    language: "Inglês",
    languageCode: "en-GB",
    level: "Intermédio",
    lastMessage: "Olá! Vamos praticar hoje?",
    lastActivity: "Hoje, 08:30",
    online: true,
  },
];

const initialReceivedInvites = [
  {
    id: 2,
    name: "Carlos Manuel",
    initials: "CM",
    language: "Inglês",
    languageCode: "en-GB",
    level: "Iniciante",
    validity: "3 dias",
    date: "Hoje",
    online: true,
  },
  {
    id: 3,
    name: "Maria José",
    initials: "MJ",
    language: "Francês",
    languageCode: "fr-FR",
    level: "Intermédio",
    validity: "1 dia",
    date: "Ontem",
    online: false,
  },
];

const initialSentInvites = [
  {
    id: 4,
    name: "Pedro António",
    initials: "PA",
    language: "Inglês",
    languageCode: "en-GB",
    validity: "7 dias",
    date: "Hoje",
    status: "Pendente",
  },
];

const initialHistory = [
  {
    id: 5,
    name: "João Paulo",
    initials: "JP",
    language: "Espanhol",
    languageCode: "es-ES",
    date: "10/12/2026",
    status: "Concluída",
  },
];

const tabs = [
  { value: "recebidos", label: "Recebidos" },
  { value: "enviados", label: "Enviados" },
  { value: "historico", label: "Histórico" },
];

function Avatar({ name, initials, online = false, size = "md" }) {
  const sizes = {
    sm: "h-10 w-10 text-xs",
    md: "h-12 w-12 text-sm",
  };

  return (
    <div className="relative shrink-0">
      <div
        className={`flex items-center justify-center rounded-full bg-orange-primary/10 font-semibold text-orange-dark ${sizes[size]}`}
      >
        {initials || name?.slice(0, 2).toUpperCase()}
      </div>

      {online && (
        <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
      )}
    </div>
  );
}

export default function PracticePanel() {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [activeTab, setActiveTab] = useState("recebidos");

  const [activePractices, setActivePractices] = useState(
    initialActivePractices
  );

  const [receivedInvites, setReceivedInvites] = useState(
    initialReceivedInvites
  );

  const [sentInvites, setSentInvites] = useState(initialSentInvites);
  const [history, setHistory] = useState(initialHistory);

  const [selectedPractice, setSelectedPractice] = useState(null);

  function handleAcceptInvite(invite) {
    setReceivedInvites((current) =>
      current.filter((item) => item.id !== invite.id)
    );

    setActivePractices((current) => [
      ...current,
      {
        ...invite,
        lastMessage: "A prática foi iniciada. Envie uma mensagem!",
        lastActivity: "Agora",
        online: invite.online,
      },
    ]);
  }

  function handleDeclineInvite(invite) {
    setReceivedInvites((current) =>
      current.filter((item) => item.id !== invite.id)
    );

    setHistory((current) => [
      {
        ...invite,
        date: "Hoje",
        status: "Recusada",
      },
      ...current,
    ]);
  }

  function handleAddInvite(inviteData) {
    const name = inviteData.contact.trim();

    const newInvite = {
      id: Date.now(),
      name,
      initials: name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      language:
        languages.find((item) => item.value === inviteData.language)?.label ||
        inviteData.language,
      languageCode: inviteData.language,
      validity: `${inviteData.validity} ${
        inviteData.validity === "1" ? "dia" : "dias"
      }`,
      date: "Agora",
      status: "Pendente",
    };

    setSentInvites((current) => [newInvite, ...current]);
    setShowInviteModal(false);
    setActiveTab("enviados");
  }

  function getTabData() {
    if (activeTab === "recebidos") return receivedInvites;
    if (activeTab === "enviados") return sentInvites;
    return history;
  }

  function renderInvites() {
    const items = getTabData();

    if (!items.length) {
      const emptyMessages = {
        recebidos: {
          title: "Sem convites recebidos",
          description: "Quando alguém o convidar para praticar, verá o convite aqui.",
        },
        enviados: {
          title: "Sem convites enviados",
          description: "Os convites que enviar aos seus contactos aparecerão aqui.",
        },
        historico: {
          title: "Sem histórico de práticas",
          description: "As suas práticas anteriores serão apresentadas aqui.",
        },
      };

      return (
        <div className="flex min-h-48 flex-col items-center justify-center px-5 py-10 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-background text-orange-dark">
            <i className="fas fa-inbox text-lg" />
          </span>

          <p className="mt-4 text-sm font-medium text-text">
            {emptyMessages[activeTab].title}
          </p>

          <p className="mt-1 max-w-sm text-xs leading-5 text-gray-500">
            {emptyMessages[activeTab].description}
          </p>
        </div>
      );
    }

    return (
      <div className="divide-y divide-gray-100">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
          >
            <div className="flex min-w-0 items-center gap-3">
              <Avatar
                name={item.name}
                initials={item.initials}
                online={item.online}
                size="sm"
              />

              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-text">
                  {item.name}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {item.language}
                  {item.level ? ` · ${item.level}` : ""}
                  {item.validity ? ` · Válido por ${item.validity}` : ""}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  {item.date}
                </p>
              </div>
            </div>

            {activeTab === "recebidos" && (
              <div className="flex shrink-0 items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handleDeclineInvite(item)}
                >
                  Recusar
                </Button>

                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleAcceptInvite(item)}
                >
                  Aceitar
                </Button>
              </div>
            )}

            {activeTab === "enviados" && (
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700">
                <i className="fas fa-clock" />
                {item.status}
              </span>
            )}

            {activeTab === "historico" && (
              <span
                className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${
                  item.status === "Concluída"
                    ? "bg-green-50 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <i
                  className={`fas ${
                    item.status === "Concluída"
                      ? "fa-check-circle"
                      : "fa-ban"
                  }`}
                />
                {item.status}
              </span>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (selectedPractice) {
    return (
      <PracticeConversation
        practice={selectedPractice}
        onBack={() => setSelectedPractice(null)}
      />
    );
  }

  return (
    <>
      <div className="mx-auto w-full max-w-7xl">
        {/* Cabeçalho */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-text">
              Praticar com um contacto
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Aprenda e pratique idiomas através de conversas.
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

        {/* Práticas activas */}
        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-text">
              Prática activa
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Continue as conversas com os seus contactos.
            </p>
          </div>

          {activePractices.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {activePractices.map((practice) => (
                <div
                  key={practice.id}
                  className="flex min-w-0 flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar
                      name={practice.name}
                      initials={practice.initials}
                      online={practice.online}
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-text">
                        {practice.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Prática de {practice.language}
                      </p>
                    </div>

                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-green-500" />
                  </div>

                  <div className="min-w-0 rounded-xl bg-background/70 px-4 py-3">
                    <p className="truncate text-sm text-gray-600">
                      {practice.lastMessage}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {practice.lastActivity}
                    </p>
                  </div>

                  <Button
                    type="button"
                    block
                    onClick={() => setSelectedPractice(practice)}
                  >
                    <i className="fas fa-comments mr-2" />
                    Abrir conversa
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-52 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-10 text-center shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
                <i className="fas fa-comments text-lg" />
              </span>

              <p className="mt-4 text-sm font-medium text-text">
                Ainda não tem práticas activas.
              </p>

              <p className="mt-1 max-w-sm text-xs leading-5 text-gray-500">
                Aceite um convite ou convide um contacto para começar a praticar.
              </p>
            </div>
          )}
        </section>

        {/* Convites */}
        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-text">
              Convites
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Consulte os convites de prática e o seu histórico.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex gap-6 overflow-x-auto border-b border-gray-100 px-5 sm:px-6">
              {tabs.map((tab) => {
                const count =
                  tab.value === "recebidos"
                    ? receivedInvites.length
                    : tab.value === "enviados"
                      ? sentInvites.length
                      : history.length;

                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActiveTab(tab.value)}
                    className={`relative flex shrink-0 cursor-pointer items-center gap-2 py-4 text-sm font-medium transition-colors ${
                      activeTab === tab.value
                        ? "text-orange-dark"
                        : "text-gray-500 hover:text-text"
                    }`}
                  >
                    {tab.label}

                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] ${
                        activeTab === tab.value
                          ? "bg-orange-primary/10 text-orange-dark"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {count}
                    </span>

                    {activeTab === tab.value && (
                      <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-orange-primary" />
                    )}
                  </button>
                );
              })}
            </div>

            {renderInvites()}
          </div>
        </section>
      </div>

      <InvitePracticeModal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        onInvite={handleAddInvite}
      />
    </>
  );
}