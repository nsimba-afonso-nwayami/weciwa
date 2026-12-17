import { useEffect } from "react";

import useAudioRecorder from "../../../hooks/useAudioRecorder";
import AudioPlayer from "./AudioPlayer";

export default function MessageComposer({
  message,
  onMessageChange,
  onSubmit,
  onSendAudio,
  active = true,
  showRecognition = true,
  placeholder = "Escreva uma mensagem...",
  helperText,
  maxLength = 1000,
  inputLabel = "Escrever mensagem",
}) {
  const {
    isRecording,
    audioDraft,
    audioError,
    startRecording,
    stopRecording,
    cancelRecording,
    discardAudio,
    consumeAudioDraft,
    clearAudioError,
  } = useAudioRecorder();

  useEffect(() => {
    if (active) return;

    if (isRecording) {
      cancelRecording();
    }

    if (audioDraft) {
      discardAudio();
    }
  }, [
    active,
    isRecording,
    audioDraft,
    cancelRecording,
    discardAudio,
  ]);

  const handleSendAudio = () => {
    if (!audioDraft || !onSendAudio) return;

    onSendAudio(audioDraft);
    consumeAudioDraft();
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-5">
      {/* Erro de gravação */}
      {audioError && (
        <div className="mb-3 flex items-start gap-2 rounded-2xl border border-red-100 bg-red-50 px-3 py-2.5">
          <i className="fas fa-circle-exclamation mt-0.5 text-sm text-red-500" />

          <p className="min-w-0 flex-1 text-xs leading-5 text-red-600">
            {audioError}
          </p>

          <button
            type="button"
            onClick={clearAudioError}
            aria-label="Fechar aviso"
            className="shrink-0 cursor-pointer text-red-400 hover:text-red-600"
          >
            <i className="fas fa-xmark" />
          </button>
        </div>
      )}

      <div className="rounded-3xl border border-gray-200 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.07)] transition-all duration-200 focus-within:border-orange-primary/60 focus-within:shadow-[0_4px_24px_rgba(242,139,80,0.12)] dark:border-[#383838] dark:bg-[#202020]">
        {isRecording ? (
          /* Gravação de áudio */
          <div className="flex min-w-0 items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="relative flex h-3 w-3 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500" />
              </span>

              <div className="min-w-0">
                <p className="text-sm font-medium text-text">
                  A gravar áudio...
                </p>

                <p className="text-xs text-gray-500">
                  Fale próximo do microfone.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={cancelRecording}
                aria-label="Cancelar gravação"
                title="Cancelar gravação"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-red-500"
              >
                <i className="fas fa-trash-can text-sm" />
              </button>

              <button
                type="button"
                onClick={stopRecording}
                aria-label="Terminar gravação"
                title="Terminar gravação"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-orange-primary text-white transition hover:bg-orange-dark"
              >
                <i className="fas fa-stop text-sm" />
              </button>
            </div>
          </div>
        ) : audioDraft ? (
          /* Pré-visualização de áudio */
          <div className="flex min-w-0 flex-wrap items-center gap-3 px-4 py-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-primary/10 text-orange-dark">
              <i className="fas fa-microphone" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="mb-2 text-xs font-semibold text-text">
                Pré-visualização do áudio
              </p>

              <AudioPlayer src={audioDraft.url} />
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={discardAudio}
                aria-label="Eliminar áudio"
                title="Eliminar áudio"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-gray-500 transition hover:bg-red-50 hover:text-red-600"
              >
                <i className="fas fa-trash-can text-sm" />
              </button>

              <button
                type="button"
                onClick={handleSendAudio}
                aria-label="Enviar áudio"
                title="Enviar áudio"
                disabled={!onSendAudio}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-orange-primary text-white transition hover:bg-orange-dark disabled:cursor-not-allowed disabled:opacity-40"
              >
                <i className="fas fa-paper-plane text-sm" />
              </button>
            </div>
          </div>
        ) : (
          /* Campo de mensagem */
          <form onSubmit={onSubmit} className="min-w-0">
            <div className="flex min-w-0 items-center gap-2 px-3 py-2">
              <input
                type="text"
                value={message}
                onChange={(event) => onMessageChange(event.target.value)}
                placeholder={placeholder}
                aria-label={inputLabel}
                maxLength={maxLength}
                className="h-11 min-h-11 min-w-0 flex-1 border-0 bg-transparent px-2 text-base text-text outline-none placeholder:text-gray-400 focus:ring-0 sm:text-sm"
              />

              {showRecognition && (
                <button
                  type="button"
                  onClick={startRecording}
                  aria-label="Gravar mensagem de áudio"
                  title="Gravar mensagem de áudio"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-orange-primary/10 hover:text-orange-dark"
                >
                  <i className="fas fa-microphone text-base" />
                </button>
              )}

              <button
                type="submit"
                disabled={!message.trim()}
                aria-label="Enviar mensagem"
                title="Enviar mensagem"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-orange-primary text-white transition-colors hover:bg-orange-dark disabled:cursor-not-allowed disabled:opacity-40"
              >
                <i className="fas fa-arrow-up text-sm" />
              </button>
            </div>

            {(helperText || message.length > 0) && (
              <div className="flex min-w-0 items-center justify-between gap-3 px-5 pb-2">
                <span className="min-w-0 truncate text-xs text-gray-400">
                  {helperText || " "}
                </span>

                <span className="shrink-0 text-xs text-gray-400">
                  {message.length}/{maxLength}
                </span>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
