import { useState } from "react";

import Button from "../../ui/Button";
import Select from "../../ui/Select";

import languages from "../../../utils/languages";

export default function TranslationPanel() {
  const [message, setMessage] = useState("");
  const [userLanguage, setUserLanguage] = useState("pt-AO");
  const [otherLanguage, setOtherLanguage] = useState("en-GB");

  const messages = [];

  return (
    <div className="mx-auto flex h-[calc(100dvh-8rem)] max-w-7xl flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

      {/* Cabeçalho */}
      <div className="flex flex-col gap-4 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-text">
            Tradução presencial
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Converse sem barreiras linguísticas.
          </p>
        </div>

        {/* Seleção de idiomas */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="w-44">
            <Select
              name="userLanguage"
              options={languages}
              value={userLanguage}
              onChange={(event) => setUserLanguage(event.target.value)}
              size="sm"
              className="rounded-full py-2"
            />
          </div>

          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
            <i className="fas fa-arrows-left-right text-xs" />
          </div>

          <div className="w-44">
            <Select
              name="otherLanguage"
              options={languages}
              value={otherLanguage}
              onChange={(event) => setOtherLanguage(event.target.value)}
              size="sm"
              className="rounded-full py-2"
            />
          </div>
        </div>
      </div>

      {/* Conversa */}
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-background/60 p-5 sm:p-7">
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
              <i className="fas fa-comments text-2xl" />
            </div>

            <h2 className="text-base font-semibold text-text">
              A sua conversa começa aqui
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              Escreva uma mensagem ou toque no microfone para conversar.
              As mensagens e respetivas traduções aparecerão aqui.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {messages.map((item) => (
              <div key={item.id}>
                {/* Mensagens e traduções */}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Campo de mensagem */}
      <div className="border-t border-gray-100 bg-white px-5 py-4 sm:px-7">
        <form
          onSubmit={(event) => {
            event.preventDefault();

            if (!message.trim()) return;

            setMessage("");
          }}
        >
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <input
                type="text"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Escreva uma mensagem..."
                maxLength={1000}
                className="h-11 w-full rounded-full border border-gray-200 bg-white px-5 text-sm text-text outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-orange-primary focus:ring-2 focus:ring-orange-primary/10"
              />
            </div>

            <button
              type="button"
              aria-label="Gravar mensagem de voz"
              title="Gravar mensagem de voz"
              className="flex cursor-pointer h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-orange-primary hover:bg-orange-primary/5 hover:text-orange-dark"
            >
              <i className="fas fa-microphone text-base" />
            </button>

            <Button
              type="submit"
              disabled={!message.trim()}
              className="!h-11 !w-11 !rounded-full !p-0"
            >
              <i className="fas fa-paper-plane" />
            </Button>
          </div>

          <p className="mt-2 px-2 text-right text-xs text-gray-400">
            {message.length} caracteres
          </p>
        </form>
      </div>
    </div>
  );
}
