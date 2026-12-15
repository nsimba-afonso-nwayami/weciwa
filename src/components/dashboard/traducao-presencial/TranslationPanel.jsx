import { useEffect, useRef, useState } from "react";

import Select from "../../ui/Select";

import MessageList from "../chat/MessageList";
import MessageBubble from "../chat/MessageBubble";
import MessageComposer from "../chat/MessageComposer";

import languages from "../../../utils/languages";

export default function TranslationPanel() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const [userLanguage, setUserLanguage] = useState("pt-AO");
  const [otherLanguage, setOtherLanguage] = useState("en-GB");

  const [isThinking, setIsThinking] = useState(false);
  const [speakingMessage, setSpeakingMessage] = useState(null);

  const responseTimeoutRef = useRef(null);

  const getLanguageName = (code) => {
    return (
      languages.find((language) => language.value === code)?.label || code
    );
  };

  const getSimulatedTranslation = (text) => {
    const translations = {
      "olá": "Hello!",
      "bom dia": "Good morning!",
      "boa tarde": "Good afternoon!",
      "boa noite": "Good evening!",
      "como estás?": "How are you?",
      "como está?": "How are you?",
      "obrigado": "Thank you!",
      "obrigada": "Thank you!",
      "até logo": "See you later!",
      "adeus": "Goodbye!",
      "sim": "Yes.",
      "não": "No.",
      "tudo bem": "I'm fine.",
    };

    if (otherLanguage.startsWith("pt")) {
      return text;
    }

    const normalized = text.trim().toLowerCase();

    return (
      translations[normalized] ||
      `[Tradução simulada para ${getLanguageName(otherLanguage)}] ${text}`
    );
  };

  const getSimulatedResponse = () => {
    if (userLanguage.startsWith("pt")) {
      return "Olá! Estou a ouvir. Como posso ajudar?";
    }

    if (otherLanguage.startsWith("pt")) {
      return "Hello! I'm listening. How can I help you?";
    }

    return "Hello! How can I help you?";
  };

  const speakText = (text, id) => {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = userLanguage;
    utterance.rate = 0.95;

    utterance.onstart = () => setSpeakingMessage(id);
    utterance.onend = () => setSpeakingMessage(null);
    utterance.onerror = () => setSpeakingMessage(null);

    window.speechSynthesis.speak(utterance);
  };

  const handleToggleSpeech = (text, id) => {
    if (speakingMessage === id) {
      window.speechSynthesis.cancel();
      setSpeakingMessage(null);
      return;
    }

    speakText(text, id);
  };

  const simulateAIResponse = () => {
    setIsThinking(true);

    responseTimeoutRef.current = setTimeout(() => {
      const response = getSimulatedResponse();

      const aiMessage = {
        id: Date.now() + 1,
        type: "received",
        content: response,
        translation: response,
        createdAt: new Date(),
      };

      setMessages((current) => [...current, aiMessage]);
      setIsThinking(false);

      speakText(response, aiMessage.id);
    }, 1800);
  };

  const handleSendMessage = (event) => {
    event.preventDefault();

    const content = message.trim();

    if (!content) return;

    const newMessage = {
      id: Date.now(),
      type: "sent",
      content,
      translation: getSimulatedTranslation(content),
      createdAt: new Date(),
    };

    setMessages((current) => [...current, newMessage]);
    setMessage("");

    simulateAIResponse();
  };

  const handleSendAudio = (audioDraft) => {
    if (!audioDraft?.url) return;

    const audioMessage = {
      id: Date.now(),
      type: "sent",
      content: "Mensagem de áudio",
      audioUrl: audioDraft.url,
      createdAt: new Date(),
    };

    setMessages((current) => [...current, audioMessage]);

    simulateAIResponse();
  };

  const handleSwapLanguages = () => {
    setUserLanguage(otherLanguage);
    setOtherLanguage(userLanguage);
  };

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
    <div className="mx-auto flex h-[calc(100dvh-8rem)] w-full min-w-0 max-w-7xl flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      {/* Cabeçalho */}
      <div className="flex w-full min-w-0 shrink-0 flex-col gap-3 overflow-hidden border-b border-gray-100 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="min-w-0">
          <h1 className="text-lg font-semibold tracking-tight text-text">
            Tradução presencial
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Converse sem barreiras linguísticas.
          </p>
        </div>

        {/* Selecção de idiomas */}
        <div className="flex w-full min-w-0 flex-wrap items-center gap-2 sm:w-auto sm:shrink-0">
          <div className="w-36 min-w-0 max-w-[calc((100vw-5rem)/2)] sm:w-44 sm:max-w-none">
            <Select
              name="userLanguage"
              options={languages}
              value={userLanguage}
              onChange={(event) => setUserLanguage(event.target.value)}
              size="sm"
              className="w-full rounded-full py-2"
            />
          </div>

          <button
            type="button"
            onClick={handleSwapLanguages}
            aria-label="Trocar idiomas"
            title="Trocar idiomas"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark transition-colors hover:bg-orange-primary/20"
          >
            <i className="fas fa-arrows-left-right text-xs" />
          </button>

          <div className="w-36 min-w-0 max-w-[calc((100vw-5rem)/2)] sm:w-44 sm:max-w-none">
            <Select
              name="otherLanguage"
              options={languages}
              value={otherLanguage}
              onChange={(event) => setOtherLanguage(event.target.value)}
              size="sm"
              className="w-full rounded-full py-2"
            />
          </div>
        </div>
      </div>

      {/* Área da conversa */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background/60">
        <MessageList
          messages={messages}
          isThinking={isThinking}
          emptyTitle="A sua conversa começa aqui"
          emptyDescription="Escreva uma mensagem ou grave um áudio para iniciar uma conversa. As mensagens e traduções aparecerão aqui."
          emptyIcon="fa-comments"
          className="mx-auto w-full max-w-4xl"
          renderMessage={(item) => (
            <MessageBubble
              key={item.id}
              sent={item.type === "sent"}
              time={item.createdAt.toLocaleTimeString("pt-AO", {
                hour: "2-digit",
                minute: "2-digit",
              })}
              text={item.content}
              audioUrl={item.audioUrl}
              translation={item.translation}
              translationLabel="Tradução simulada"
              showSpeakButton={item.type === "received" && !item.audioUrl}
              isSpeaking={speakingMessage === item.id}
              onSpeak={() => handleToggleSpeech(item.content, item.id)}
            />
          )}
        />

        {/* Campo de mensagem */}
        <MessageComposer
          message={message}
          onMessageChange={setMessage}
          onSubmit={handleSendMessage}
          onSendAudio={handleSendAudio}
          showRecognition
          placeholder="Escreva uma mensagem..."
        />
      </div>
    </div>
  );
}
