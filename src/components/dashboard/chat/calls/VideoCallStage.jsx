export default function VideoCallStage({
  call,
  participantName,
  participantInitials = "",
  participantIcon,
}) {
  const {
    isCameraEnabled,
    isMicrophoneEnabled,
    isFullscreen,
    callError,
    localVideoRef,
    videoStageRef,
    toggleFullscreen,
    clearCallError,
  } = call;

  return (
    <div
      ref={videoStageRef}
      className={`relative h-full min-h-0 w-full overflow-hidden bg-[#171717] ${
        isFullscreen ? "flex items-center justify-center" : ""
      }`}
    >
      <video
        ref={localVideoRef}
        autoPlay
        muted
        playsInline
        className={`absolute inset-0 h-full w-full object-cover ${
          isCameraEnabled ? "block" : "hidden"
        }`}
      />

      {!isCameraEnabled && (
        <div className="video-call-white absolute inset-0 flex flex-col items-center justify-center bg-[#171717] px-6 text-center">
          <div className="video-call-white flex h-28 w-28 items-center justify-center rounded-full border border-white/10 bg-[#242424] text-3xl font-semibold sm:h-32 sm:w-32">
            {participantInitials ? (
              participantInitials
            ) : (
              <i className={`fas ${participantIcon || "fa-user"}`} />
            )}
          </div>

          <p className="video-call-white mt-6 text-lg font-semibold">
            Câmara desligada
          </p>

          <p className="video-call-white mt-2 max-w-xs text-sm leading-6">
            A câmara está desactivada. Active-a novamente para continuar a videochamada.
          </p>
        </div>
      )}

      <div className="video-call-white absolute left-4 top-4 z-20 flex flex-col gap-1 rounded-xl border border-white/10 bg-black/75 px-4 py-3 shadow-lg backdrop-blur-sm sm:left-6 sm:top-6">
        <span className="font-semibold">{participantName}</span>

        <span className="text-xs">Videochamada</span>
      </div>

      <button
        type="button"
        onClick={toggleFullscreen}
        title={
          isFullscreen
            ? "Sair do ecrã inteiro"
            : "Abrir em ecrã inteiro"
        }
        aria-label={
          isFullscreen
            ? "Sair do ecrã inteiro"
            : "Abrir em ecrã inteiro"
        }
        className="video-call-white absolute right-4 top-4 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/75 shadow-lg transition-colors hover:bg-black sm:right-6 sm:top-6"
      >
        <i
          className={`fas ${
            isFullscreen ? "fa-compress" : "fa-expand"
          }`}
        />
      </button>

      <div className="video-call-white absolute bottom-4 left-4 z-20 flex items-center gap-2 rounded-lg border border-white/10 bg-black/75 px-4 py-2.5 text-xs shadow-lg backdrop-blur-sm sm:bottom-6 sm:left-6">
        <span
          className={`h-2.5 w-2.5 shrink-0 rounded-full ${
            isMicrophoneEnabled ? "bg-green-400" : "bg-red-400"
          }`}
        />

        <span className="font-medium">
          Microfone {isMicrophoneEnabled ? "ligado" : "desligado"}
        </span>
      </div>

      {callError && (
        <div
          role="alert"
          className="absolute bottom-4 left-1/2 z-30 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-xl border border-red-200 bg-white p-3 text-sm text-red-700 shadow-lg dark:border-red-900 dark:bg-[#242424] dark:text-red-300 sm:bottom-6"
        >
          <div className="flex items-start gap-3">
            <i className="fas fa-exclamation-circle mt-0.5" />

            <span className="min-w-0 flex-1">{callError}</span>

            <button
              type="button"
              onClick={clearCallError}
              aria-label="Fechar aviso"
              className="shrink-0 cursor-pointer"
            >
              <i className="fas fa-times" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
