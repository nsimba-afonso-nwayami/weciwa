import { useEffect } from "react";
import { createPortal } from "react-dom";

const sizeClasses = {
  sm: "mx-4 my-4 w-[calc(100%-2rem)] max-w-md max-h-[calc(100dvh-2rem)] rounded-lg sm:mx-0 sm:my-0 sm:w-full sm:max-h-[80vh]",
  md: "mx-4 my-4 w-[calc(100%-2rem)] max-w-2xl max-h-[calc(100dvh-2rem)] rounded-lg sm:mx-0 sm:my-0 sm:w-full sm:max-h-[85vh]",
  lg: "h-full w-full max-w-none max-h-none rounded-none",
};

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
}) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* Fundo escurecido e desfocado */}
      <button
        type="button"
        aria-label="Fechar janela"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/50 backdrop-blur-sm"
      />

      {/* Conteúdo do modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className={`relative z-10 flex flex-col overflow-hidden border border-gray-100 bg-white text-text shadow-2xl animate-[modalEnter_0.3s_ease-out] dark:border-gray-700 ${
          sizeClasses[size] || sizeClasses.md
        }`}
      >
        {/* Cabeçalho */}
        <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-700 sm:px-6">
          <h2
            id="modal-title"
            className="text-base font-semibold tracking-tight text-text sm:text-lg"
          >
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-background hover:text-orange-dark dark:hover:text-orange-primary"
          >
            <i className="fas fa-times text-lg" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
          {children}
        </div>
      </div>

      <style>
        {`
          @keyframes modalEnter {
            from {
              opacity: 0;
              transform: translateY(12px) scale(0.98);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}
      </style>
    </div>,
    document.body
  );
}
