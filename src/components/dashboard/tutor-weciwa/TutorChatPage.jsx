import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../../ui/Button";

import ConversationLayout from "../chat/ConversationLayout";
import MessageList from "../chat/MessageList";
import MessageBubble from "../chat/MessageBubble";
import MessageComposer from "../chat/MessageComposer";

export default function TutorChatPage({
  language = "Inglês",
  area = "Geral",
  settings,
}) {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isThinking, setIsThinking] = useState(false);
  const [speakingMessage, setSpeakingMessage] = useState(null);

  const responseTimeoutRef = useRef(null);

  function getCurrentTime() {
    return new Date();
  }

  function getTutorResponse(text) {
    const normalized = text.trim().toLowerCase();

    if (
      normalized.includes("olá") ||
      normalized.includes("bom dia") ||
      normalized.includes("boa tarde") ||
      normalized.includes("boa noite")
    ) {
      return `Olá! Seja bem-vindo à sua sessão de ${language}. Vamos praticar juntos. O que gostaria de aprender hoje?`;
    }

    if (
      normalized.includes("obrigado") ||
      normalized.includes("obrigada")
    ) {
      return "De nada! É um prazer ajudar. Continue a praticar, pois a consistência é importante para aprender um novo idioma.";
    }

    if (
      normalized.includes("não entendo") ||
      normalized.includes("não percebo") ||
      normalized.includes("explica")
    ) {
      return `Claro! Vou explicar de uma forma mais simples. Estamos a praticar ${language}, na área de ${area}. Qual é a parte que gostaria de compreender melhor?`;
    }

    if (
      normalized.includes("como se diz") ||
      normalized.includes("como dizer")
    ) {
      return `Boa pergunta! Vamos trabalhar essa expressão em ${language}. Escreva a frase completa que pretende aprender e vamos praticá-la juntos.`;
    }

    if (
      normalized.includes("exemplo") ||
      normalized.includes("exercício") ||
      normalized.includes("exercicio")
    ) {
      return `Vamos fazer um exercício de ${language}, relacionado com ${area}. Tente escrever uma frase sobre este tema e depois vamos analisar a sua resposta.`;
    }

    return `Muito bem! Vamos continuar a praticar ${language}, com foco em ${area}. Pode desenvolver um pouco mais a sua ideia? Assim conseguimos trabalhar melhor o seu vocabulário e a sua comunicação.`;
  }

  function speakText(text, id) {
    if (
      settings?.features?.speech === false ||
      !("speechSynthesis" in window)
    ) {
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "pt-AO";
    utterance.rate = 0.95;

    utterance.onstart = () => setSpeakingMessage(id);
    utterance.onend = () => setSpeakingMessage(null);
    utterance.onerror = () => setSpeakingMessage(null);

    window.speechSynthesis.speak(utterance);
  }

  function handleToggleSpeech(text, id) {
    if (!("speechSynthesis" in window)) return;

    if (speakingMessage === id) {
      window.speechSynthesis.cancel();
      setSpeakingMessage(null);
      return;
    }

    speakText(text, id);
  }

  function simulateAIResponse(content) {
    setIsThinking(true);

    responseTimeoutRef.current = setTimeout(() => {
      const response = getTutorResponse(content);

      const aiMessage = {
        id: Date.now() + 1,
        type: "received",
        content: response,
        createdAt: getCurrentTime(),
      };

      setMessages((current) => [...current, aiMessage]);
      setIsThinking(false);

      speakText(response, aiMessage.id);
    }, 1800);
  }

  function handleSendMessage(event) {
    event.preventDefault();

    const content = message.trim();

    if (!content || isThinking) return;

    const newMessage = {
      id: Date.now(),
      type: "sent",
      content,
      createdAt: getCurrentTime(),
    };

    setMessages((current) => [...current, newMessage]);
    setMessage("");

    simulateAIResponse(content);
  }

  function handleSendAudio(audioDraft) {
    if (!audioDraft?.url || isThinking) return;

    const audioMessage = {
      id: Date.now(),
      type: "sent",
      content: "Mensagem de áudio",
      audioUrl: audioDraft.url,
      createdAt: getCurrentTime(),
    };

    setMessages((current) => [...current, audioMessage]);

    simulateAIResponse("Enviei uma mensagem de áudio.");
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
        showSpeakButton={item.type === "received" && !item.audioUrl}
        isSpeaking={speakingMessage === item.id}
        onSpeak={() => handleToggleSpeech(item.content, item.id)}
      />
    );
  }

  useEffect(() => {
    return () => {
      if (responseTimeoutRef.current) {
        clearTimeout(responseTimeoutRef.current);
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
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
              onClick={() => navigate("/tutor-weciwa")}
              className="!h-10 !w-10 !shrink-0 !rounded-full !p-0"
            >
              <i className="fas fa-arrow-left" />
            </Button>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
              <i className="fas fa-comments" />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold text-text">
                Tutor WeCiwa
              </h1>

              <p className="truncate text-xs text-gray-500">
                {language} · {area}
              </p>
            </div>
          </div>

          <span className="hidden items-center gap-2 rounded-full bg-orange-primary/10 px-3 py-1.5 text-xs font-medium text-orange-dark sm:flex">
            <i className="fas fa-graduation-cap" />
            Prática de idiomas
          </span>
        </>
      }
      composer={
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
      }
    >
      <MessageList
        messages={messages}
        isThinking={isThinking}
        renderMessage={renderMessage}
        emptyTitle="Comece a sua conversa"
        emptyDescription="Escreva uma mensagem ou grave um áudio para começar a praticar o idioma."
        emptyIcon="fa-comments"
        className="h-full min-h-0 overflow-y-auto overscroll-contain px-4 py-5"
      />
    </ConversationLayout>
  );
}