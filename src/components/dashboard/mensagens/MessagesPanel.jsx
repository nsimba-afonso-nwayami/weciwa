import { useEffect, useRef, useState } from "react";

import MessageBubble from "../chat/MessageBubble";
import MessageComposer from "../chat/MessageComposer";

const tabs = [
  { id: "all", label: "Tudo" },
  { id: "people", label: "Pessoas" },
  { id: "messages", label: "Mensagens" },
  { id: "groups", label: "Grupos" },
];

const initialConversations = [
  {
    id: 1,
    type: "person",
    name: "Ana Sofia",
    initials: "AS",
    online: true,
    unread: 2,
    time: "08:42",
    preview: "Podemos começar a praticar inglês?",
    messages: [
      { id: 1, text: "Olá! Como estás?", time: "08:30", sent: false },
      { id: 2, text: "Estou bem, obrigado. E tu?", time: "08:32", sent: true },
      { id: 3, text: "Também estou bem!", time: "08:35", sent: false },
      {
        id: 4,
        text: "Podemos começar a praticar inglês?",
        time: "08:42",
        sent: false,
      },
    ],
  },
  {
    id: 2,
    type: "person",
    name: "Carlos Manuel",
    initials: "CM",
    online: false,
    unread: 0,
    time: "Ontem",
    preview: "Obrigado pela ajuda!",
    messages: [
      {
        id: 1,
        text: "Olá, Carlos. Conseguiste resolver o exercício?",
        time: "Ontem",
        sent: true,
      },
      {
        id: 2,
        text: "Sim, consegui. Obrigado pela ajuda!",
        time: "Ontem",
        sent: false,
      },
    ],
  },
  {
    id: 3,
    type: "group",
    name: "Inglês para iniciantes",
    initials: "II",
    online: false,
    unread: 3,
    members: 8,
    time: "Ontem",
    preview: "Maria: Até à próxima aula!",
    messages: [
      {
        id: 1,
        text: "Bem-vindos ao grupo de prática de inglês!",
        time: "Ontem",
        sent: false,
        sender: "Ana Sofia",
      },
      {
        id: 2,
        text: "Obrigado! Estou pronto para começar.",
        time: "Ontem",
        sent: true,
      },
      {
        id: 3,
        text: "Até à próxima aula!",
        time: "Ontem",
        sent: false,
        sender: "Maria",
      },
    ],
  },
  {
    id: 4,
    type: "person",
    name: "Pedro António",
    initials: "PA",
    online: true,
    unread: 0,
    time: "Seg.",
    preview: "Perfeito, combinado.",
    messages: [
      {
        id: 1,
        text: "Podemos combinar uma sessão de conversação.",
        time: "Seg.",
        sent: true,
      },
      {
        id: 2,
        text: "Perfeito, combinado.",
        time: "Seg.",
        sent: false,
      },
    ],
  },
];

export default function MessagesPanel() {
  const [activeTab, setActiveTab] = useState("all");
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [message, setMessage] = useState("");

  const messagesEndRef = useRef(null);

  const filteredConversations = conversations.filter((conversation) => {
    if (activeTab === "people") {
      return conversation.type === "person";
    }

    if (activeTab === "groups") {
      return conversation.type === "group";
    }

    if (activeTab === "messages") {
      return conversation.messages.length > 0;
    }

    return true;
  });

  const totalUnread = conversations.reduce(
    (total, conversation) => total + conversation.unread,
    0
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [selectedConversation?.messages.length]);

  useEffect(() => {
    return () => {
      conversations.forEach((conversation) => {
        conversation.messages.forEach((item) => {
          if (item.audioUrl) {
            URL.revokeObjectURL(item.audioUrl);
          }
        });
      });
    };
  }, []);

  const getCurrentTime = () =>
    new Date().toLocaleTimeString("pt-AO", {
      hour: "2-digit",
      minute: "2-digit",
    });

  const handleOpenConversation = (conversation) => {
    setSelectedConversation(conversation);
    setMessage("");

    setConversations((previous) =>
      previous.map((item) =>
        item.id === conversation.id ? { ...item, unread: 0 } : item
      )
    );
  };

  const handleSendMessage = (event) => {
    event.preventDefault();

    const text = message.trim();

    if (!text || !selectedConversation) return;

    const time = getCurrentTime();

    const newMessage = {
      id: Date.now(),
      text,
      time,
      sent: true,
      type: "text",
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === selectedConversation.id
          ? {
              ...conversation,
              time,
              preview: text,
              messages: [...conversation.messages, newMessage],
            }
          : conversation
      )
    );

    setSelectedConversation((previous) => ({
      ...previous,
      time,
      preview: text,
      messages: [...previous.messages, newMessage],
    }));

    setMessage("");
  };

  const handleSendAudio = (audioDraft) => {
    if (!audioDraft?.url || !selectedConversation) return;

    const time = getCurrentTime();

    const newMessage = {
      id: Date.now(),
      type: "audio",
      audioUrl: audioDraft.url,
      audioBlob: audioDraft.blob,
      time,
      sent: true,
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === selectedConversation.id
          ? {
              ...conversation,
              time,
              preview: "Mensagem de áudio",
              messages: [...conversation.messages, newMessage],
            }
          : conversation
      )
    );

    setSelectedConversation((previous) => ({
      ...previous,
      time,
      preview: "Mensagem de áudio",
      messages: [...previous.messages, newMessage],
    }));
  };

  const handleBackToConversations = () => {
    setSelectedConversation(null);
    setMessage("");
  };

  return (
    <div className="h-full min-h-0 w-full overflow-hidden">
      <section className="flex h-full min-h-0 w-full overflow-hidden bg-white dark:bg-gray-950">

        {/* Lista de conversas */}
        <div
          className={`min-h-0 w-full shrink-0 flex-col overflow-hidden border-r border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-950 md:flex md:w-80 lg:w-[22rem] xl:w-[24rem] ${
            selectedConversation ? "hidden" : "flex"
          }`}
        >
          {/* Cabeçalho */}
          <div className="shrink-0 border-b border-gray-100 px-5 py-6 dark:border-gray-800 sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-semibold tracking-tight text-text dark:text-gray-100">
                  Mensagens
                </h1>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  As suas conversas e contactos.
                </p>
              </div>

              {totalUnread > 0 && (
                <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-orange-primary px-2 text-xs font-semibold text-white dark:text-white">
                  {totalUnread}
                </span>
              )}
            </div>
          </div>

          {/* Separadores */}
          <div className="shrink-0 overflow-x-auto border-b border-gray-100 px-5 dark:border-gray-800 sm:px-6">
            <div className="flex min-w-max gap-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer whitespace-nowrap py-4 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "text-orange-dark dark:text-orange-primary"
                      : "text-gray-500 hover:text-text dark:text-gray-400 dark:hover:text-white"
                  }`}
                >
                  {tab.label}

                  {activeTab === tab.id && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-orange-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Lista de conversas */}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {filteredConversations.length > 0 ? (
              filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  type="button"
                  onClick={() => handleOpenConversation(conversation)}
                  className={`flex w-full cursor-pointer items-center gap-3 border-b border-gray-100 px-5 py-4 text-left transition-colors dark:border-gray-800 sm:px-6 ${
                    selectedConversation?.id === conversation.id
                      ? "bg-background dark:bg-gray-900"
                      : "bg-white hover:bg-background dark:bg-gray-950 dark:hover:bg-gray-900/70"
                  }`}
                >
                  <div className="relative shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-primary/10 text-sm font-semibold text-orange-dark dark:bg-orange-primary/15 dark:text-orange-primary">
                      {conversation.type === "group" ? (
                        <i className="fas fa-user-group" />
                      ) : (
                        conversation.initials
                      )}
                    </div>

                    {conversation.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500 dark:border-gray-950" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate text-sm font-semibold text-text dark:text-gray-100">
                        {conversation.name}
                      </h3>

                      <span className="shrink-0 text-[11px] text-gray-400 dark:text-gray-500">
                        {conversation.time}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                        {conversation.preview}
                      </p>

                      {conversation.unread > 0 && (
                        <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-orange-primary px-1 text-[10px] font-semibold text-white dark:text-white">
                          {conversation.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className="px-6 py-16 text-center">
                <i className="fas fa-comments text-2xl text-gray-300 dark:text-gray-600" />

                <p className="mt-3 text-sm font-medium text-text dark:text-gray-200">
                  Nenhuma conversa encontrada.
                </p>

                <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                  As conversas desta categoria aparecerão aqui.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Área da conversa */}
        <div
          className={`min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-white dark:bg-gray-950 ${
            selectedConversation ? "flex" : "hidden md:flex"
          }`}
        >
          {selectedConversation ? (
            <>
              {/* Cabeçalho da conversa */}
              <div className="flex h-[77px] shrink-0 items-center gap-3 border-b border-gray-100 px-4 dark:border-gray-800 sm:px-6">
                <button
                  type="button"
                  onClick={handleBackToConversations}
                  aria-label="Voltar às conversas"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-background hover:text-orange-dark dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-orange-primary md:hidden"
                >
                  <i className="fas fa-arrow-left" />
                </button>

                <div className="relative shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-primary/10 text-sm font-semibold text-orange-dark dark:bg-orange-primary/15 dark:text-orange-primary">
                    {selectedConversation.type === "group" ? (
                      <i className="fas fa-user-group" />
                    ) : (
                      selectedConversation.initials
                    )}
                  </div>

                  {selectedConversation.online && (
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500 dark:border-gray-950" />
                  )}
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-sm font-semibold text-text dark:text-gray-100">
                    {selectedConversation.name}
                  </h2>

                  <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
                    {selectedConversation.type === "group"
                      ? `${selectedConversation.members} participantes`
                      : selectedConversation.online
                        ? "Disponível"
                        : "Contacto"}
                  </p>
                </div>
              </div>

              {/* Histórico de mensagens */}
              <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain bg-background/50 px-4 py-6 dark:bg-gray-900/40 sm:px-6">
                <div className="mb-6 text-center">
                  <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-gray-400 dark:bg-gray-800 dark:text-gray-400">
                    Início da conversa
                  </span>
                </div>

                {selectedConversation.messages.map((item) => (
                  <MessageBubble
                    key={item.id}
                    sent={item.sent}
                    sender={item.sender}
                    time={item.time}
                    text={item.text}
                    audioUrl={item.audioUrl}
                    groupSender={
                      selectedConversation.type === "group" && !item.sent
                    }
                    status={item.sent ? "✓✓" : undefined}
                  />
                ))}

                <div ref={messagesEndRef} />
              </div>
            </>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-6 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background dark:bg-gray-900">
                <i className="fas fa-comments text-2xl text-orange-primary" />
              </div>

              <h2 className="mt-6 text-sm font-semibold text-text dark:text-gray-100">
                As suas conversas começam aqui.
              </h2>

              <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500 dark:text-gray-400">
                Seleccione uma conversa para consultar as mensagens e
                comunicar com os seus contactos.
              </p>
            </div>
          )}

          {/* Compositor de mensagens */}
          <div className="shrink-0 border-t border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-950">
            <div className={selectedConversation ? "block" : "hidden"}>
              <MessageComposer
                active={!!selectedConversation}
                message={message}
                onMessageChange={setMessage}
                onSubmit={handleSendMessage}
                onSendAudio={handleSendAudio}
                showRecognition
                placeholder="Escreva uma mensagem..."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
