import { useEffect, useRef, useState } from "react";

import Button from "../../ui/Button";

import ConversationLayout from "../chat/ConversationLayout";
import MessageList from "../chat/MessageList";
import MessageBubble from "../chat/MessageBubble";
import MessageComposer from "../chat/MessageComposer";

import useMediaCall, {
  formatCallDuration,
} from "../../../hooks/useMediaCall";

import CallControls from "../chat/calls/CallControls";
import CallInterface from "../chat/calls/CallInterface";

export default function PracticeConversation({ practice, onBack }) {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "received",
      content: `Olá! Que bom que começámos a praticar ${practice.language}. Como estás hoje?`,
      createdAt: new Date(Date.now() - 120000),
    },
    {
      id: 2,
      type: "sent",
      content: "Olá! Estou bem, obrigado. E tu?",
      createdAt: new Date(Date.now() - 60000),
    },
    {
      id: 3,
      type: "received",
      content: "Também estou bem! Vamos conversar um pouco para praticar.",
      createdAt: new Date(Date.now() - 30000),
    },
  ]);

  const [isThinking, setIsThinking] = useState(false);

  const responseTimeoutRef = useRef(null);

  const call = useMediaCall();

  const {
    callType,
    isConnecting,
    callError,
    startCall,
    clearCallError,
  } = call;

  function getCurrentTime() {
    return new Date();
  }

  function getPracticeResponse(text) {
    const normalized = text.trim().toLowerCase();

    if (
      normalized.includes("olá") ||
      normalized.includes("hello") ||
      normalized.includes("bom dia")
    ) {
      return "Olá! Como estás? É sempre bom praticar contigo.";
    }

    if (
      normalized.includes("obrigado") ||
      normalized.includes("obrigada") ||
      normalized.includes("thank you")
    ) {
      return "De nada! Continua a praticar. Estás a melhorar!";
    }

    if (
      normalized.includes("como se diz") ||
      normalized.includes("como dizer")
    ) {
      return "Podemos aprender essa expressão juntos. Tenta escrever a frase e vamos praticar.";
    }

    return "Muito bem! Continua. É através destas conversas que conseguimos melhorar a nossa comunicação.";
  }

  function simulateResponse(content) {
    setIsThinking(true);

    responseTimeoutRef.current = setTimeout(() => {
      const response = getPracticeResponse(content);

      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          type: "received",
          content: response,
          createdAt: getCurrentTime(),
        },
      ]);

      setIsThinking(false);
      responseTimeoutRef.current = null;
    }, 1800);
  }

  function handleSendMessage(event) {
    event.preventDefault();

    const content = message.trim();

    if (!content || isThinking) return;

    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        type: "sent",
        content,
        createdAt: getCurrentTime(),
      },
    ]);

    setMessage("");
    simulateResponse(content);
  }

  function handleSendAudio(audioDraft) {
    if (!audioDraft?.url || isThinking) return;

    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        type: "sent",
        content: "Mensagem de áudio",
        audioUrl: audioDraft.url,
        createdAt: getCurrentTime(),
      },
    ]);

    simulateResponse("Enviei uma mensagem de áudio.");
  }

  function renderMessage(item) {
    return (
      <MessageBubble
        key={item.id}
        sent={item.type === "sent"}
        time={item.createdAt.toLocaleTimeString("pt-AO", {
          hour: "2-digit",
          minute: "2-digit",
        })}
        text={item.content}
        audioUrl={item.audioUrl}
      />
    );
  }

  useEffect(() => {
    return () => {
      if (responseTimeoutRef.current) {
        clearTimeout(responseTimeoutRef.current);
      }
    };
  }, []);

  return (
    <ConversationLayout
      header={
        <>
          <div className="flex min-w-0 items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="!h-10 !w-10 !shrink-0 !rounded-full !p-0"
            >
              <i className="fas fa-arrow-left" />
            </Button>

            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-sm font-semibold text-orange-dark">
              {practice.initials}

              {practice.online && (
                <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-white bg-green-500 dark:border-[#171717]" />
              )}
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold text-text dark:text-[#F5F5F5]">
                {practice.name}
              </h1>

              <p className="truncate text-xs text-gray-500 dark:text-[#B0B0B0]">
                {callType
                  ? callType === "video"
                    ? "Videochamada em curso"
                    : "Chamada de voz em curso"
                  : `Prática de ${practice.language}`}
              </p>
            </div>

            {callType && (
              <div className="ml-2 hidden shrink-0 rounded-full bg-orange-primary/10 px-3 py-1.5 text-xs font-semibold tabular-nums text-orange-dark dark:bg-orange-primary/15 dark:text-orange-primary sm:block">
                <i className="fas fa-clock mr-2" />
                {formatCallDuration(call.callDuration)}
              </div>
            )}
          </div>

          {!callType && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => startCall("audio")}
                disabled={isConnecting}
                title="Chamada de voz"
                aria-label="Iniciar chamada de voz"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark transition-colors hover:bg-orange-primary/20 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-orange-primary/15 dark:text-orange-primary dark:hover:bg-orange-primary/25"
              >
                <i className="fas fa-phone text-sm" />
              </button>

              <button
                type="button"
                onClick={() => startCall("video")}
                disabled={isConnecting}
                title="Videochamada"
                aria-label="Iniciar videochamada"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark transition-colors hover:bg-orange-primary/20 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-orange-primary/15 dark:text-orange-primary dark:hover:bg-orange-primary/25"
              >
                <i className="fas fa-video text-sm" />
              </button>
            </div>
          )}
        </>
      }
      composer={
        callType ? (
          <CallControls call={call} />
        ) : (
          <MessageComposer
            message={message}
            onMessageChange={setMessage}
            onSubmit={handleSendMessage}
            onSendAudio={handleSendAudio}
            showRecognition
            placeholder="Escreva uma mensagem..."
            maxLength={1000}
            inputLabel={`Escrever mensagem para ${practice.name}`}
          />
        )
      }
    >
      {callType ? (
        <CallInterface
          call={call}
          participantName={practice.name}
          participantInitials={practice.initials}
          participantIcon="fa-user"
        />
      ) : (
        <div className="flex h-full min-h-0 flex-col">
          {callError && (
            <div
              role="alert"
              className="mx-4 mt-3 flex shrink-0 items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
            >
              <i className="fas fa-exclamation-circle mt-0.5" />

              <div className="min-w-0 flex-1">{callError}</div>

              <button
                type="button"
                onClick={clearCallError}
                aria-label="Fechar aviso"
                className="shrink-0 cursor-pointer"
              >
                <i className="fas fa-times" />
              </button>
            </div>
          )}

          {isConnecting && (
            <div className="mx-4 mt-3 flex shrink-0 items-center gap-2 rounded-xl bg-orange-primary/10 p-3 text-sm text-orange-dark dark:bg-orange-primary/15 dark:text-orange-primary">
              <i className="fas fa-spinner fa-spin" />
              A aguardar autorização dos dispositivos...
            </div>
          )}

          <MessageList
            messages={messages}
            isThinking={isThinking}
            renderMessage={renderMessage}
            emptyTitle="Comece a praticar"
            emptyDescription={`Envie uma mensagem para ${practice.name} e comece a praticar ${practice.language}.`}
            emptyIcon="fa-comments"
            className="h-full min-h-0 overflow-y-auto overscroll-contain px-4 py-5"
          />
        </div>
      )}
    </ConversationLayout>
  );
}
