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

export default function ClassConversation({ classData, onBack }) {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "received",
      sender: "Ana Sofia",
      content: `Olá a todos! Sejam bem-vindos à turma ${classData.name}.`,
      createdAt: new Date(Date.now() - 180000),
    },
    {
      id: 2,
      type: "received",
      sender: "Carlos Manuel",
      content: "Obrigado pelo convite. Estou pronto para começar!",
      createdAt: new Date(Date.now() - 120000),
    },
    {
      id: 3,
      type: "sent",
      content: "Olá a todos! Vamos começar a nossa prática.",
      createdAt: new Date(Date.now() - 60000),
    },
    {
      id: 4,
      type: "received",
      sender: "Pedro António",
      content: "Boa ideia! Podemos começar com uma apresentação.",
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

  const participants = classData.participants || [];

  const responseParticipants = participants.filter(
    (participant) => participant.name !== "Eu"
  );

  function getResponse(content) {
    const normalized = content.trim().toLowerCase();

    if (
      normalized.includes("olá") ||
      normalized.includes("hello") ||
      normalized.includes("bom dia")
    ) {
      return "Olá! Que bom ver a participação de todos. Vamos continuar a praticar!";
    }

    if (
      normalized.includes("obrigado") ||
      normalized.includes("obrigada") ||
      normalized.includes("thank you")
    ) {
      return "De nada! Estamos aqui para aprender em conjunto.";
    }

    if (
      normalized.includes("como se diz") ||
      normalized.includes("como dizer")
    ) {
      return "Podemos ajudar com essa expressão. Vamos tentar construir a frase juntos.";
    }

    return "Boa participação! É importante praticarmos em conjunto para melhorar a nossa comunicação.";
  }

  function simulateResponse(content) {
    if (responseParticipants.length === 0) return;

    setIsThinking(true);

    responseTimeoutRef.current = setTimeout(() => {
      const participant =
        responseParticipants[
          Math.floor(Math.random() * responseParticipants.length)
        ];

      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          type: "received",
          sender: participant.name,
          content: getResponse(content),
          createdAt: new Date(),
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
        createdAt: new Date(),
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
        createdAt: new Date(),
      },
    ]);

    simulateResponse("Enviei uma mensagem de áudio.");
  }

  function renderMessage(item) {
    return (
      <MessageBubble
        key={item.id}
        sent={item.type === "sent"}
        sender={item.sender}
        groupSender={
          item.type === "received" ? item.sender : undefined
        }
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

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
              <i className="fas fa-users" />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold text-text dark:text-[#F5F5F5]">
                {classData.name}
              </h1>

              <p className="truncate text-xs text-gray-500 dark:text-[#B0B0B0]">
                {callType
                  ? callType === "video"
                    ? "Videochamada em curso"
                    : "Chamada de voz em curso"
                  : `${classData.language} · ${participants.length} participantes`}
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
            placeholder="Escreva uma mensagem para a turma..."
            maxLength={1000}
            inputLabel={`Escrever mensagem para ${classData.name}`}
          />
        )
      }
    >
      {callType ? (
        <CallInterface
          call={call}
          participantName={classData.name}
          participantInitials="TM"
          participantIcon="fa-users"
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
            emptyTitle="Comece a conversa"
            emptyDescription={`Envie uma mensagem para os participantes de ${classData.name}.`}
            emptyIcon="fa-comments"
            className="h-full min-h-0 overflow-y-auto overscroll-contain px-4 py-5"
          />
        </div>
      )}
    </ConversationLayout>
  );
}
