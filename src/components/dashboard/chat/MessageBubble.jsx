import AudioPlayer from "./AudioPlayer";

export default function MessageBubble({
  sent = false,
  sender,
  time,
  text,
  audioUrl,
  translation,
  translationLabel = "Tradução",
  onSpeak,
  isSpeaking = false,
  showSpeakButton = false,
  groupSender = false,
  status,
}) {
  return (
    <div
      className={`flex w-full min-w-0 ${
        sent ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex min-w-0 max-w-[85%] flex-col sm:max-w-[75%] ${
          sent ? "items-end" : "items-start"
        }`}
      >
        {groupSender && sender && (
          <span className="mb-1 px-1 text-[11px] font-medium text-gray-500">
            {sender}
          </span>
        )}

        <div
          className={`min-w-0 max-w-full overflow-hidden rounded-2xl px-4 py-3 ${
            sent
              ? "rounded-br-sm bg-orange-primary text-white"
              : "rounded-bl-sm border border-gray-100 bg-white text-text"
          }`}
        >
          <div className="mb-1 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            {sender && !groupSender && (
              <span
                className={`text-xs font-medium ${
                  sent ? "text-white/80" : "text-gray-500"
                }`}
              >
                {sender}
              </span>
            )}

            {time && (
              <span
                className={`text-[10px] ${
                  sent ? "text-white/70" : "text-gray-400"
                }`}
              >
                {time}
              </span>
            )}
          </div>

          {audioUrl ? (
            <div className="flex min-w-0 items-center gap-2 py-1">
              <i className="fas fa-microphone shrink-0 text-sm" />

              <div className="min-w-0 flex-1">
                <p className="mb-2 text-xs font-medium">
                  Mensagem de áudio
                </p>

                <AudioPlayer
                  src={audioUrl}
                  className={sent ? "brightness-95" : ""}
                />
              </div>
            </div>
          ) : (
            <>
              {text && (
                <p className="min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-sm leading-6">
                  {text}
                </p>
              )}

              {translation && translation !== text && (
                <div
                  className={`mt-3 min-w-0 border-t pt-2 ${
                    sent ? "border-white/20" : "border-gray-100"
                  }`}
                >
                  <p
                    className={`mb-1 text-[10px] font-medium uppercase tracking-wide ${
                      sent ? "text-white/70" : "text-orange-dark"
                    }`}
                  >
                    {translationLabel}
                  </p>

                  <p className="min-w-0 break-words [overflow-wrap:anywhere] text-sm leading-6">
                    {translation}
                  </p>
                </div>
              )}
            </>
          )}

          {status && (
            <div
              className={`mt-1.5 flex items-center justify-end gap-1 text-[10px] ${
                sent ? "text-white/70" : "text-gray-400"
              }`}
            >
              <span>{status}</span>
            </div>
          )}

          {showSpeakButton && !audioUrl && onSpeak && (
            <div className="mt-2 flex justify-end">
              <button
                type="button"
                onClick={onSpeak}
                title={isSpeaking ? "Parar leitura" : "Ouvir mensagem"}
                aria-label={isSpeaking ? "Parar leitura" : "Ouvir mensagem"}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-gray-400 transition hover:bg-orange-primary/10 hover:text-orange-dark"
              >
                <i
                  className={`fas ${
                    isSpeaking ? "fa-volume-high" : "fa-volume-low"
                  } text-sm`}
                />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
