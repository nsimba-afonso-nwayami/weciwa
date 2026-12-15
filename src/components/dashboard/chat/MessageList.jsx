import { useEffect, useRef } from "react";

export default function MessageList({
  messages = [],
  renderMessage,
  isThinking = false,
  emptyTitle = "A sua conversa começa aqui",
  emptyDescription = "Escreva uma mensagem ou grave um áudio para iniciar uma conversa.",
  emptyIcon = "fa-comments",
  className = "",
}) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isThinking]);

  return (
    <div
      className={`min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto px-3 py-5 sm:px-6 ${className}`}
    >
      {messages.length === 0 ? (
        <div className="flex min-h-full min-w-0 flex-col items-center justify-center px-3 text-center">
          <div className="mb-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
            <i className={`fas ${emptyIcon} text-xl`} />
          </div>

          <h2 className="text-base font-semibold text-text">
            {emptyTitle}
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
            {emptyDescription}
          </p>
        </div>
      ) : (
        <div className="mx-auto flex w-full min-w-0 max-w-4xl flex-col gap-4">
          {messages.map((item) => (
            <div key={item.id} className="w-full min-w-0">
              {renderMessage(item)}
            </div>
          ))}

          {isThinking && (
            <div className="flex w-full min-w-0 justify-start">
              <div className="flex min-w-0 items-center gap-2 rounded-2xl rounded-bl-md border border-gray-100 bg-white px-4 py-3 shadow-sm">
                <span className="h-2 w-2 shrink-0 animate-bounce rounded-full bg-orange-primary" />
                <span className="h-2 w-2 shrink-0 animate-bounce rounded-full bg-orange-primary [animation-delay:150ms]" />
                <span className="h-2 w-2 shrink-0 animate-bounce rounded-full bg-orange-primary [animation-delay:300ms]" />
                <span className="text-xs text-gray-500">
                  A preparar resposta...
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      <div ref={endRef} />
    </div>
  );
}
