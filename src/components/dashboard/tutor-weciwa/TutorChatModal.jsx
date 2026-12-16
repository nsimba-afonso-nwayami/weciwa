import { useState } from "react";

import Modal from "../../ui/Modal";

import MessageList from "../chat/MessageList";
import MessageBubble from "../chat/MessageBubble";
import MessageComposer from "../chat/MessageComposer";

export default function TutorChatModal({
  isOpen,
  onClose,
  language,
  area,
  settings,
}) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  function getCurrentTime() {
    return new Date().toLocaleTimeString("pt-PT", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function handleSendMessage(content) {
    const text = typeof content === "string" ? content.trim() : message.trim();

    if (!text) return;

    const newMessage = {
      id: Date.now(),
      type: "sent",
      content: text,
      createdAt: getCurrentTime(),
    };

    setMessages((previous) => [...previous, newMessage]);
    setMessage("");
  }

  function handleSendAudio(audioDraft) {
    if (!audioDraft?.url) return;

    const newMessage = {
      id: Date.now(),
      type: "sent",
      content: "Mensagem de áudio",
      audioUrl: audioDraft.url,
      audioBlob: audioDraft.blob,
      createdAt: getCurrentTime(),
    };

    setMessages((previous) => [...previous, newMessage]);
  }

  function renderMessage(item) {
    return (
      <MessageBubble
        key={item.id}
        sent={item.type === "sent"}
        text={item.content}
        audioUrl={item.audioUrl}
        time={item.createdAt}
      />
    );
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Tutor WeCiwa"
      size="lg"
    >
      <div className="flex min-h-[420px] flex-col gap-5">
        {/* Informações da sessão */}
        <div className="flex shrink-0 items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-text">
              {language} · {area}
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Converse e pratique ao seu ritmo.
            </p>
          </div>

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
            <i className="fas fa-comments" />
          </span>
        </div>

        {/* Histórico de mensagens */}
        <div className="min-h-[280px] min-w-0 flex-1 overflow-hidden rounded-xl bg-background/60">
          <MessageList
            messages={messages}
            renderMessage={renderMessage}
            emptyTitle="Comece a sua conversa"
            emptyDescription="Escreva uma mensagem ou grave um áudio para começar a praticar o idioma."
            emptyIcon="fa-comments"
            className="h-full min-h-[280px] max-h-[360px] overflow-y-auto overscroll-contain px-4 py-5"
          />
        </div>

        {/* Compositor de mensagens */}
        <div className="shrink-0">
          <MessageComposer
            message={message}
            onMessageChange={setMessage}
            onSubmit={handleSendMessage}
            onSendAudio={handleSendAudio}
            showRecognition={settings?.features?.recognition !== false}
            placeholder="Escreva uma mensagem..."
            helperText={
              settings?.features?.speech !== false
                ? "Leitura automática em voz alta"
                : "Leitura automática desactivada"
            }
            maxLength={1000}
            inputLabel="Escrever mensagem para o Tutor WeCiwa"
          />
        </div>
      </div>
    </Modal>
  );
}
