import { useState } from "react";

import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Modal from "../../ui/Modal";

export default function TutorChatModal({
  isOpen,
  onClose,
  language,
  area,
  settings,
}) {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!message.trim()) return;

    setMessage("");
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Tutor WeCiwa"
      size="lg"
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-text">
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

        <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl bg-background/60 px-5 py-8 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
            <i className="fas fa-comments text-2xl" />
          </div>

          <h2 className="text-base font-semibold text-text">
            Escreva uma mensagem para começar a praticar.
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
            Converse com o Tutor WeCiwa e pratique o idioma ao seu ritmo.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <Input
                name="tutorMessage"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Escreva uma mensagem..."
                size="md"
                className="!h-11 !rounded-full !py-0"
                maxLength={1000}
              />
            </div>

            {settings?.features?.recognition !== false && (
              <button
                type="button"
                aria-label="Gravar mensagem de voz"
                title="Gravar mensagem de voz"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-orange-primary hover:bg-orange-primary/5 hover:text-orange-dark"
              >
                <i className="fas fa-microphone text-base" />
              </button>
            )}

            <Button
              type="submit"
              disabled={!message.trim()}
              className="!h-11 !w-11 !shrink-0 !rounded-full !p-0"
            >
              <i className="fas fa-paper-plane" />
            </Button>
          </div>

          <div className="mt-2 flex items-center justify-between px-2">
            <span className="text-xs text-gray-400">
              {settings?.features?.speech !== false
                ? "Leitura automática em voz alta"
                : "Leitura automática desactivada"}
            </span>

            <span className="text-xs text-gray-400">
              {message.length}/1000
            </span>
          </div>
        </form>
      </div>
    </Modal>
  );
}
